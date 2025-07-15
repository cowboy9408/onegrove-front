/**
 * OneGrove 앱 사용자 식별자(Identity) 전달 전용 브릿지 함수들
 * 로그인 시 Identity 전달, 상태 확인, 디버깅 기능
 */

import { callNativeFunction, isNativeApp, logBridgeCall } from './nativeBridge';

// 사용자 식별자 전달 및 검증
export const setUserIdentityWithValidation = async (userId) => {
  if (!userId) {
    throw new Error('사용자 식별자가 필요합니다.');
  }

  if (!isNativeApp()) {
    console.warn('네이티브 앱 환경이 아닙니다. Identity 전달을 건너뜁니다.');
    return { success: false, reason: 'Not in native app' };
  }

  try {
    // 사용자 식별자 문자열로 변환
    const userIdString = String(userId);
    
    // 브릿지를 통해 네이티브 앱에 전달
    const result = await callNativeFunction('setUserIdentity', userIdString);
    
    logBridgeCall('setUserIdentity', { userId: userIdString }, result);
    
    if (result) {
      console.log('✅ 사용자 식별자 전달 성공:', userIdString);
      return { success: true, userId: userIdString };
    } else {
      console.warn('⚠️ 사용자 식별자 전달 실패 (네이티브 응답 없음)');
      return { success: false, reason: 'No response from native' };
    }
  } catch (error) {
    console.error('❌ 사용자 식별자 전달 중 오류:', error);
    return { success: false, error: error.message };
  }
};

// 로그인 시 통합 Identity 처리
export const handleLoginIdentity = async (loginResponse, inputUsername) => {
  if (!loginResponse) {
    throw new Error('로그인 응답 데이터가 필요합니다.');
  }

  // 사용자 식별자 추출 (여러 가능한 필드명 확인)
  const userId = loginResponse.userId || 
                loginResponse.id || 
                loginResponse.username || 
                loginResponse.user_id || 
                loginResponse.memberId || 
                inputUsername; // 입력한 username을 fallback으로 사용

  if (!userId) {
    console.warn('사용자 식별자를 찾을 수 없습니다. 로그인 응답 데이터:', loginResponse);
    return { success: false, reason: 'User ID not found in response' };
  }

  // Identity 전달 시도
  const result = await setUserIdentityWithValidation(userId);
  
  // 결과 로깅
  if (result.success) {
    console.log('🎉 로그인 Identity 처리 완료:', {
      userId: result.userId,
      source: 'login_response'
    });
  } else {
    console.warn('⚠️ 로그인 Identity 처리 실패:', result);
  }

  return result;
};

// Identity 상태 확인
export const checkIdentityStatus = async () => {
  if (!isNativeApp()) {
    return { isSet: false, reason: 'Not in native app' };
  }

  try {
    // 네이티브 앱에서 현재 Identity 상태 확인
    const result = await callNativeFunction('getUserIdentity');
    
    return {
      isSet: !!result,
      userId: result || null,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Identity 상태 확인 실패:', error);
    return { isSet: false, error: error.message };
  }
};

// Identity 전달 디버깅 정보
export const getIdentityDebugInfo = async () => {
  const debugInfo = {
    timestamp: new Date().toISOString(),
    isNativeApp: isNativeApp(),
    bridgeAvailable: false,
    identityStatus: null,
    lastError: null
  };

  if (isNativeApp()) {
    try {
      // 브릿지 통신 가능 여부 확인
      await callNativeFunction('getAccessToken');
      debugInfo.bridgeAvailable = true;
    } catch (error) {
      debugInfo.bridgeAvailable = false;
      debugInfo.lastError = error.message;
    }

    // Identity 상태 확인
    try {
      debugInfo.identityStatus = await checkIdentityStatus();
    } catch (error) {
      debugInfo.identityStatus = { error: error.message };
    }
  }

  return debugInfo;
};

// 개발 환경에서 Identity 전달 테스트
export const testIdentityTransfer = async (testUserId = 'test_user_123') => {
  if (process.env.NODE_ENV !== 'development') {
    console.warn('테스트 함수는 개발 환경에서만 사용할 수 있습니다.');
    return;
  }

  console.group('🧪 Identity 전달 테스트');
  
  // 1. 디버깅 정보 확인
  const debugInfo = await getIdentityDebugInfo();
  console.log('디버깅 정보:', debugInfo);
  
  // 2. 테스트 Identity 전달
  const result = await setUserIdentityWithValidation(testUserId);
  console.log('전달 결과:', result);
  
  // 3. 전달 후 상태 확인
  const statusAfter = await checkIdentityStatus();
  console.log('전달 후 상태:', statusAfter);
  
  console.groupEnd();
  
  return {
    debugInfo,
    transferResult: result,
    statusAfter
  };
};

// 로그인 모달에서 사용할 간편 함수
export const sendLoginIdentityToApp = async (loginData, inputUsername) => {
  console.log('🔐 로그인 Identity 앱 전달 시작');
  
  const result = await handleLoginIdentity(loginData, inputUsername);
  
  if (result.success) {
    console.log('✅ Identity 전달 완료:', result.userId);
  } else {
    console.warn('⚠️ Identity 전달 실패:', result.reason || result.error);
  }
  
  return result;
}; 