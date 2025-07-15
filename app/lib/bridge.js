/**
 * OneGrove 앱 브릿지 통신 통합 인덱스
 * 모든 브릿지 관련 함수들을 한 곳에서 export
 */

// 기본 브릿지 유틸리티
export {
  isNativeApp,
  BridgeError,
  callNativeFunction,
  addNativeEventListener,
  addNativeEventListeners,
  checkBridgeStatus,
  logBridgeCall
} from './nativeBridge';

// 인증 관련 브릿지 함수
export {
  saveAccessToken,
  getAccessToken,
  clearAccessToken,
  setUserIdentity,
  clearUserIdentity,
  handleLogin,
  handleLogout,
  checkAuthStatus
} from './authBridge';

// 알림 관련 브릿지 함수
export {
  getNotificationStatus,
  openAppSettings,
  setAppPushEnabled,
  addPermissionChangeListener,
  NotificationManager,
  getNotificationManager,
  checkNotificationAvailability
} from './notificationBridge';

// Identity 전달 관련 브릿지 함수
export {
  setUserIdentityWithValidation,
  handleLoginIdentity,
  checkIdentityStatus,
  getIdentityDebugInfo,
  testIdentityTransfer,
  sendLoginIdentityToApp
} from './identityBridge';

// 브릿지 통신 초기화 함수
export const initializeBridge = async () => {
  if (!isNativeApp()) {
    console.warn('Not in native app environment, bridge initialization skipped');
    return { success: false, reason: 'Not in native app' };
  }

  try {
    // 브릿지 통신 상태 확인
    const bridgeStatus = await checkBridgeStatus();
    if (!bridgeStatus.isAvailable) {
      throw new Error(bridgeStatus.reason);
    }

    // 알림 매니저 초기화
    const notificationManager = getNotificationManager();
    await notificationManager.initialize();

    console.log('Bridge initialization completed successfully');
    return { success: true };
  } catch (error) {
    console.error('Bridge initialization failed:', error);
    return { success: false, error: error.message };
  }
};

// 브릿지 통신 정리 함수
export const cleanupBridge = () => {
  if (!isNativeApp()) return;

  try {
    // 알림 매니저 정리
    const notificationManager = getNotificationManager();
    notificationManager.cleanup();

    console.log('Bridge cleanup completed');
  } catch (error) {
    console.error('Bridge cleanup failed:', error);
  }
}; 