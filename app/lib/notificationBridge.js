/**
 * OneGrove 앱 푸시 알림 관련 브릿지 통신 함수들
 * 알림 권한 관리, 푸시 설정 변경, 이벤트 처리 기능
 */

import { callNativeFunction, addNativeEventListener, isNativeApp, logBridgeCall } from './nativeBridge';

// 알림 상태 조회 (디바이스 권한 + 앱 푸시 설정)
export const getNotificationStatus = async () => {
  try {
    const result = await callNativeFunction('getNotificationStatus');
    logBridgeCall('getNotificationStatus', {}, result);
    
    // 기본값 설정 (네이티브에서 응답이 없는 경우)
    return {
      systemNotificationEnabled: result?.systemNotificationEnabled || false,
      appNotificationEnabled: result?.appNotificationEnabled || false,
      ...result
    };
  } catch (error) {
    console.error('Failed to get notification status:', error);
    return {
      systemNotificationEnabled: false,
      appNotificationEnabled: false,
      error: error.message
    };
  }
};

// 앱 설정 화면으로 이동 (디바이스 알림 권한 설정)
export const openAppSettings = async () => {
  try {
    const result = await callNativeFunction('openAppSettings');
    logBridgeCall('openAppSettings', {}, result);
    return result;
  } catch (error) {
    console.error('Failed to open app settings:', error);
    throw error;
  }
};

// 앱 푸시 알림 설정 변경
export const setAppPushEnabled = async (enabled) => {
  if (typeof enabled !== 'boolean') {
    throw new Error('Invalid enabled value provided. Expected boolean.');
  }

  try {
    const result = await callNativeFunction('setAppPushEnabled', enabled);
    logBridgeCall('setAppPushEnabled', { enabled }, result);
    return result;
  } catch (error) {
    console.error('Failed to set app push enabled:', error);
    throw error;
  }
};

// 권한 변경 이벤트 리스너 등록
export const addPermissionChangeListener = (callback) => {
  if (!isNativeApp()) {
    console.warn('Native app not available, permission change listener not registered');
    return () => {}; // 빈 함수 반환
  }

  return addNativeEventListener('onPermissionChanged', (hasNotificationPermission) => {
    console.log('Permission changed:', hasNotificationPermission);
    callback(hasNotificationPermission);
  });
};

// 통합 알림 상태 관리 클래스
export class NotificationManager {
  constructor() {
    this.listeners = new Set();
    this.removePermissionListener = null;
    this.currentStatus = null;
  }

  // 알림 상태 초기화 및 이벤트 리스너 등록
  async initialize() {
    if (!isNativeApp()) {
      console.warn('Native app not available, notification manager not initialized');
      return false;
    }

    try {
      // 초기 상태 조회
      this.currentStatus = await getNotificationStatus();
      
      // 권한 변경 이벤트 리스너 등록
      this.removePermissionListener = addPermissionChangeListener(async (hasNotificationPermission) => {
        // 권한 변경 시 전체 상태 다시 조회
        this.currentStatus = await getNotificationStatus();
        
        // 등록된 모든 리스너에게 알림
        this.listeners.forEach(callback => {
          callback(this.currentStatus);
        });
      });

      return true;
    } catch (error) {
      console.error('Failed to initialize notification manager:', error);
      return false;
    }
  }

  // 상태 변경 리스너 등록
  addStatusChangeListener(callback) {
    this.listeners.add(callback);
    
    // 현재 상태가 있으면 즉시 호출
    if (this.currentStatus) {
      callback(this.currentStatus);
    }

    // 리스너 해제 함수 반환
    return () => {
      this.listeners.delete(callback);
    };
  }

  // 현재 알림 상태 반환
  getCurrentStatus() {
    return this.currentStatus;
  }

  // 앱 푸시 설정 변경 및 상태 업데이트
  async setAppPushEnabled(enabled) {
    const result = await setAppPushEnabled(enabled);
    
    if (result) {
      // 설정 변경 후 상태 다시 조회
      this.currentStatus = await getNotificationStatus();
      
      // 리스너들에게 상태 변경 알림
      this.listeners.forEach(callback => {
        callback(this.currentStatus);
      });
    }
    
    return result;
  }

  // 알림 완전 활성화 (시스템 권한 + 앱 설정)
  async enableFullNotification() {
    try {
      const status = await getNotificationStatus();
      
      // 시스템 권한이 없으면 설정 화면으로 이동
      if (!status.systemNotificationEnabled) {
        const settingsOpened = await openAppSettings();
        if (!settingsOpened) {
          throw new Error('Failed to open app settings');
        }
        return { success: false, reason: 'Need system permission' };
      }
      
      // 앱 푸시 설정 활성화
      if (!status.appNotificationEnabled) {
        const appEnabled = await this.setAppPushEnabled(true);
        if (!appEnabled) {
          throw new Error('Failed to enable app push');
        }
      }
      
      return { success: true };
    } catch (error) {
      console.error('Failed to enable full notification:', error);
      return { success: false, error: error.message };
    }
  }

  // 정리 (컴포넌트 언마운트 시 호출)
  cleanup() {
    this.listeners.clear();
    
    if (this.removePermissionListener) {
      this.removePermissionListener();
      this.removePermissionListener = null;
    }
  }
}

// 싱글톤 인스턴스
let notificationManager = null;

// 알림 매니저 인스턴스 가져오기
export const getNotificationManager = () => {
  if (!notificationManager) {
    notificationManager = new NotificationManager();
  }
  return notificationManager;
};

// 알림 상태 확인 헬퍼 함수
export const checkNotificationAvailability = async () => {
  if (!isNativeApp()) {
    return { available: false, reason: 'Not in native app' };
  }

  try {
    const status = await getNotificationStatus();
    return {
      available: status.systemNotificationEnabled && status.appNotificationEnabled,
      systemEnabled: status.systemNotificationEnabled,
      appEnabled: status.appNotificationEnabled,
      status
    };
  } catch (error) {
    return { available: false, error: error.message };
  }
}; 