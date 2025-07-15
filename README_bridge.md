# OneGrove 앱 브릿지 통신 사용 가이드

## 1. 개요

OneGrove 앱의 WebView와 네이티브 간 브릿지 통신을 위한 JavaScript 라이브러리입니다.

## 2. 설치 및 초기화

### 2.1 브릿지 초기화

```javascript
import { initializeBridge, cleanupBridge } from '../lib/bridge';

// 앱 시작 시 브릿지 초기화
useEffect(() => {
  const init = async () => {
    const result = await initializeBridge();
    if (result.success) {
      console.log('브릿지 초기화 완료');
    } else {
      console.warn('브릿지 초기화 실패:', result.reason);
    }
  };

  init();

  // 컴포넌트 언마운트 시 정리
  return () => {
    cleanupBridge();
  };
}, []);
```

## 3. 인증 관련 사용법

### 3.1 기본 토큰 관리

```javascript
import { 
  saveAccessToken, 
  getAccessToken, 
  clearAccessToken,
  handleLogin,
  handleLogout 
} from '../lib/bridge';

// 로그인 성공 시
const onLoginSuccess = async (token, userId) => {
  // 통합 로그인 처리 (토큰 저장 + 사용자 ID 등록)
  const result = await handleLogin(token, userId);
  if (result.success) {
    console.log('로그인 처리 완료');
  }
};

// 로그아웃 시
const onLogout = async () => {
  // 통합 로그아웃 처리 (토큰 삭제 + 사용자 ID 해제)
  const result = await handleLogout();
  if (result.success) {
    console.log('로그아웃 처리 완료');
  }
};

// 토큰 조회
const checkToken = async () => {
  const token = await getAccessToken();
  if (token) {
    console.log('토큰 존재');
  } else {
    console.log('토큰 없음');
  }
};
```

### 3.2 Zustand 스토어 사용

```javascript
import { useAuthStore } from '../store/auth';

const MyComponent = () => {
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const getAccessToken = useAuthStore((state) => state.getAccessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const syncWithBridge = useAuthStore((state) => state.syncWithBridge);

  const handleLogin = async (token, userId) => {
    // 토큰 저장 (브릿지 통신 포함)
    await setAccessToken(token, userId);
  };

  const handleLogout = async () => {
    // 토큰 삭제 (브릿지 통신 포함)
    await removeAccessToken();
  };

  const syncTokens = async () => {
    // 브릿지와 로컬 스토어 동기화
    await syncWithBridge();
  };

  return (
    <div>
      <button onClick={handleLogin}>로그인</button>
      <button onClick={handleLogout}>로그아웃</button>
      <button onClick={syncTokens}>토큰 동기화</button>
    </div>
  );
};
```

## 4. 알림 관련 사용법

### 4.1 알림 상태 확인

```javascript
import { 
  getNotificationStatus,
  checkNotificationAvailability 
} from '../lib/bridge';

const checkNotifications = async () => {
  const status = await getNotificationStatus();
  console.log('시스템 알림 권한:', status.systemNotificationEnabled);
  console.log('앱 푸시 설정:', status.appNotificationEnabled);

  const availability = await checkNotificationAvailability();
  console.log('알림 사용 가능:', availability.available);
};
```

### 4.2 알림 설정 변경

```javascript
import { 
  setAppPushEnabled,
  openAppSettings 
} from '../lib/bridge';

const enablePush = async () => {
  const result = await setAppPushEnabled(true);
  if (result) {
    console.log('앱 푸시 활성화 완료');
  }
};

const openSettings = async () => {
  const result = await openAppSettings();
  if (result) {
    console.log('설정 화면 열기 완료');
  }
};
```

### 4.3 알림 매니저 사용

```javascript
import { getNotificationManager } from '../lib/bridge';

const NotificationComponent = () => {
  const [notificationStatus, setNotificationStatus] = useState(null);
  
  useEffect(() => {
    const notificationManager = getNotificationManager();
    
    // 알림 매니저 초기화
    notificationManager.initialize();
    
    // 상태 변경 리스너 등록
    const removeListener = notificationManager.addStatusChangeListener((status) => {
      setNotificationStatus(status);
    });
    
    return () => {
      removeListener();
      notificationManager.cleanup();
    };
  }, []);

  const toggleAppPush = async () => {
    const notificationManager = getNotificationManager();
    const currentStatus = notificationManager.getCurrentStatus();
    
    await notificationManager.setAppPushEnabled(!currentStatus.appNotificationEnabled);
  };

  return (
    <div>
      <p>시스템 알림: {notificationStatus?.systemNotificationEnabled ? '허용' : '차단'}</p>
      <p>앱 푸시: {notificationStatus?.appNotificationEnabled ? '활성' : '비활성'}</p>
      <button onClick={toggleAppPush}>앱 푸시 토글</button>
    </div>
  );
};
```

## 5. 네이티브 앱 환경 확인

```javascript
import { isNativeApp } from '../lib/bridge';

const MyComponent = () => {
  const handleAction = () => {
    if (isNativeApp()) {
      // 네이티브 앱에서만 실행될 코드
      console.log('네이티브 앱 환경');
    } else {
      // 웹 브라우저에서만 실행될 코드
      console.log('웹 브라우저 환경');
    }
  };

  return <button onClick={handleAction}>액션 실행</button>;
};
```

## 6. 에러 처리

```javascript
import { BridgeError } from '../lib/bridge';

const handleBridgeCall = async () => {
  try {
    await someNativeFunction();
  } catch (error) {
    if (error instanceof BridgeError) {
      console.error('브릿지 에러:', error.functionName, error.message);
    } else {
      console.error('일반 에러:', error);
    }
  }
};
```

## 7. 디버깅

개발 환경에서 브릿지 통신 로그를 확인하려면:

1. 브라우저 개발자 도구 콘솔에서 🌉 Bridge Call 로그 확인
2. 네이티브 앱의 로깅 모드 활성화 (스플래시 화면에서 좌측 상단 5회 클릭)
3. 앱 내 로그 뷰어에서 실시간 통신 내역 확인

## 8. 주의사항

- 브릿지 함수는 비동기 함수이므로 항상 `await` 또는 `.then()` 사용
- 네이티브 앱 환경이 아닌 경우 적절한 fallback 처리 구현
- 토큰 관리 시 보안을 위해 로그에 실제 토큰 값 노출 방지
- 컴포넌트 언마운트 시 이벤트 리스너 정리 필수 