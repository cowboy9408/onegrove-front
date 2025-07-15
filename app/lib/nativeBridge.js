/**
 * OneGrove 앱 WebView-Native 브릿지 통신 유틸리티
 * Flutter InAppWebView JavaScript Handler를 사용한 통신
 */

// 네이티브 앱 환경 감지
export const isNativeApp = () => {
  return typeof window !== 'undefined' && 
         window.flutter_inappwebview && 
         typeof window.flutter_inappwebview.callHandler === 'function';
};

// 브릿지 통신 에러 처리
export class BridgeError extends Error {
  constructor(message, functionName, originalError) {
    super(message);
    this.name = 'BridgeError';
    this.functionName = functionName;
    this.originalError = originalError;
  }
}

// 네이티브 함수 호출 (Web → Native)
export const callNativeFunction = async (functionName, ...args) => {
  if (!isNativeApp()) {
    console.warn(`Native function ${functionName} called but not in native app environment`);
    return null;
  }

  try {
    const result = await window.flutter_inappwebview.callHandler(functionName, ...args);
    console.log(`Native function ${functionName} called successfully:`, result);
    return result;
  } catch (error) {
    console.error(`Error calling native function ${functionName}:`, error);
    throw new BridgeError(`Failed to call native function ${functionName}`, functionName, error);
  }
};

// 네이티브 이벤트 리스너 등록 (Native → Web)
export const addNativeEventListener = (eventName, callback) => {
  if (typeof window === 'undefined') return;

  const eventHandler = (event) => {
    console.log(`Native event ${eventName} received:`, event.detail);
    callback(event.detail);
  };

  window.addEventListener(eventName, eventHandler, false);
  
  // 리스너 해제 함수 반환
  return () => {
    window.removeEventListener(eventName, eventHandler, false);
  };
};

// 여러 이벤트 리스너 일괄 등록
export const addNativeEventListeners = (eventListeners) => {
  const removeListeners = [];
  
  Object.entries(eventListeners).forEach(([eventName, callback]) => {
    const removeListener = addNativeEventListener(eventName, callback);
    removeListeners.push(removeListener);
  });
  
  // 모든 리스너 해제 함수 반환
  return () => {
    removeListeners.forEach(removeListener => removeListener());
  };
};

// 브릿지 통신 상태 확인
export const checkBridgeStatus = async () => {
  if (!isNativeApp()) {
    return {
      isAvailable: false,
      reason: 'Not in native app environment'
    };
  }

  try {
    // getAccessToken 함수를 테스트로 호출해서 브릿지 상태 확인
    await callNativeFunction('getAccessToken');
    return {
      isAvailable: true,
      reason: 'Bridge communication is working'
    };
  } catch (error) {
    return {
      isAvailable: false,
      reason: `Bridge communication failed: ${error.message}`
    };
  }
};

// 디버깅용 로그 함수
export const logBridgeCall = (functionName, params, result) => {
  if (process.env.NODE_ENV === 'development') {
    console.group(`🌉 Bridge Call: ${functionName}`);
    console.log('Parameters:', params);
    console.log('Result:', result);
    console.groupEnd();
  }
}; 