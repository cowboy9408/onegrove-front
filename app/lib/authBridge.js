/**
 * OneGrove 앱 인증 관련 브릿지 통신 함수들
 * 토큰 관리, 사용자 식별자 등록/해제 기능
 */

import { callNativeFunction, isNativeApp, logBridgeCall } from './nativeBridge';

// 액세스 토큰 저장 (로그인 성공 시)
export const saveAccessToken = async (accessToken) => {
  if (!accessToken || typeof accessToken !== 'string') {
    throw new Error('Invalid access token provided');
  }

  try {
    const result = await callNativeFunction('saveAccessToken', accessToken);
    logBridgeCall('saveAccessToken', { accessToken: '[HIDDEN]' }, result);
    return result;
  } catch (error) {
    console.error('Failed to save access token:', error);
    throw error;
  }
};

// 저장된 액세스 토큰 조회
export const getAccessToken = async () => {
  try {
    const result = await callNativeFunction('getAccessToken');
    logBridgeCall('getAccessToken', {}, result ? '[TOKEN_RETRIEVED]' : '[NO_TOKEN]');
    return result || null;
  } catch (error) {
    console.error('Failed to get access token:', error);
    throw error;
  }
};

// 모든 토큰 삭제 (로그아웃 시)
export const clearAccessToken = async () => {
  try {
    const result = await callNativeFunction('clearAccessToken');
    logBridgeCall('clearAccessToken', {}, result);
    return result;
  } catch (error) {
    console.error('Failed to clear access token:', error);
    throw error;
  }
};

// 사용자 식별자를 푸시서버에 등록 (로그인 후)
export const setUserIdentity = async (userId) => {
  if (!userId || typeof userId !== 'string') {
    throw new Error('Invalid user ID provided');
  }

  try {
    const result = await callNativeFunction('setUserIdentity', userId);
    logBridgeCall('setUserIdentity', { userId }, result);
    return result;
  } catch (error) {
    console.error('Failed to set user identity:', error);
    throw error;
  }
};

// 푸시서버의 Identity 해제 (로그아웃 시)
export const clearUserIdentity = async () => {
  try {
    const result = await callNativeFunction('clearUserIdentity');
    logBridgeCall('clearUserIdentity', {}, result);
    return result;
  } catch (error) {
    console.error('Failed to clear user identity:', error);
    throw error;
  }
};

// 통합 로그인 처리 (토큰 저장 + 사용자 식별자 등록)
export const handleLogin = async (accessToken, userId) => {
  if (!isNativeApp()) {
    console.warn('Native app not available, skipping bridge login');
    return { success: false, reason: 'Not in native app' };
  }

  try {
    // 액세스 토큰 저장
    const tokenSaved = await saveAccessToken(accessToken);
    if (!tokenSaved) {
      throw new Error('Failed to save access token');
    }

    // 사용자 식별자 등록 (userId가 제공된 경우)
    if (userId) {
      const identitySet = await setUserIdentity(userId);
      if (!identitySet) {
        console.warn('Failed to set user identity, but login will continue');
      }
    }

    return { success: true };
  } catch (error) {
    console.error('Login bridge process failed:', error);
    return { success: false, error: error.message };
  }
};

// 통합 로그아웃 처리 (토큰 삭제 + 사용자 식별자 해제)
export const handleLogout = async () => {
  if (!isNativeApp()) {
    console.warn('Native app not available, skipping bridge logout');
    return { success: false, reason: 'Not in native app' };
  }

  try {
    // 병렬로 토큰 삭제와 사용자 식별자 해제 실행
    const [tokenCleared, identityCleared] = await Promise.allSettled([
      clearAccessToken(),
      clearUserIdentity()
    ]);

    const results = {
      tokenCleared: tokenCleared.status === 'fulfilled' ? tokenCleared.value : false,
      identityCleared: identityCleared.status === 'fulfilled' ? identityCleared.value : false
    };

    // 하나라도 실패하면 경고 출력하지만 전체 프로세스는 성공으로 처리
    if (!results.tokenCleared) {
      console.warn('Failed to clear access token');
    }
    if (!results.identityCleared) {
      console.warn('Failed to clear user identity');
    }

    return { success: true, results };
  } catch (error) {
    console.error('Logout bridge process failed:', error);
    return { success: false, error: error.message };
  }
};

// 인증 상태 확인 (토큰 존재 여부 확인)
export const checkAuthStatus = async () => {
  if (!isNativeApp()) {
    return { isAuthenticated: false, reason: 'Not in native app' };
  }

  try {
    const token = await getAccessToken();
    return { 
      isAuthenticated: !!token, 
      hasToken: !!token 
    };
  } catch (error) {
    console.error('Failed to check auth status:', error);
    return { isAuthenticated: false, error: error.message };
  }
}; 