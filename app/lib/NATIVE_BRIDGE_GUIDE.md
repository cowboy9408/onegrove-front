# 네이티브 앱 브릿지 메시지 수신 및 처리 가이드

## 1. 개요

OneGrove 앱에서 WebView와 네이티브 간 브릿지 통신을 위한 네이티브 앱 구현 가이드입니다.

## 2. Flutter InAppWebView 설정

### 2.1 JavaScript Handler 등록

```dart
// main.dart 또는 WebView 화면에서
InAppWebView(
  onWebViewCreated: (controller) {
    // JavaScript Handler 등록
    controller.addJavaScriptHandler(
      handlerName: 'setUserIdentity',
      callback: (args) {
        return handleSetUserIdentity(args.first);
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'getAccessToken',
      callback: (args) {
        return handleGetAccessToken();
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'saveAccessToken',
      callback: (args) {
        return handleSaveAccessToken(args.first);
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'clearAccessToken',
      callback: (args) {
        return handleClearAccessToken();
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'clearUserIdentity',
      callback: (args) {
        return handleClearUserIdentity();
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'getNotificationStatus',
      callback: (args) {
        return handleGetNotificationStatus();
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'setAppPushEnabled',
      callback: (args) {
        return handleSetAppPushEnabled(args.first);
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'openAppSettings',
      callback: (args) {
        return handleOpenAppSettings();
      },
    );
    
    controller.addJavaScriptHandler(
      handlerName: 'getUserIdentity',
      callback: (args) {
        return handleGetUserIdentity();
      },
    );
  },
)
```

## 3. 브릿지 핸들러 구현

### 3.1 사용자 식별자 관리

```dart
class UserIdentityManager {
  static String? _currentUserId;
  static final SharedPreferences _prefs = await SharedPreferences.getInstance();
  
  // 사용자 식별자 설정
  static Future<bool> setUserIdentity(String userId) async {
    try {
      _currentUserId = userId;
      await _prefs.setString('user_identity', userId);
      
      // 푸시 알림 서비스에 사용자 식별자 등록
      await PushNotificationService.registerUserIdentity(userId);
      
      print('✅ 사용자 식별자 설정 완료: $userId');
      return true;
    } catch (e) {
      print('❌ 사용자 식별자 설정 실패: $e');
      return false;
    }
  }
  
  // 사용자 식별자 조회
  static Future<String?> getUserIdentity() async {
    try {
      _currentUserId ??= _prefs.getString('user_identity');
      return _currentUserId;
    } catch (e) {
      print('❌ 사용자 식별자 조회 실패: $e');
      return null;
    }
  }
  
  // 사용자 식별자 삭제
  static Future<bool> clearUserIdentity() async {
    try {
      _currentUserId = null;
      await _prefs.remove('user_identity');
      
      // 푸시 알림 서비스에서 사용자 식별자 해제
      await PushNotificationService.unregisterUserIdentity();
      
      print('✅ 사용자 식별자 삭제 완료');
      return true;
    } catch (e) {
      print('❌ 사용자 식별자 삭제 실패: $e');
      return false;
    }
  }
}
```

### 3.2 토큰 관리

```dart
class TokenManager {
  static const String _tokenKey = 'access_token';
  static final SharedPreferences _prefs = await SharedPreferences.getInstance();
  
  // 토큰 저장
  static Future<bool> saveAccessToken(String token) async {
    try {
      await _prefs.setString(_tokenKey, token);
      print('✅ 토큰 저장 완료');
      return true;
    } catch (e) {
      print('❌ 토큰 저장 실패: $e');
      return false;
    }
  }
  
  // 토큰 조회
  static Future<String?> getAccessToken() async {
    try {
      return _prefs.getString(_tokenKey);
    } catch (e) {
      print('❌ 토큰 조회 실패: $e');
      return null;
    }
  }
  
  // 토큰 삭제
  static Future<bool> clearAccessToken() async {
    try {
      await _prefs.remove(_tokenKey);
      print('✅ 토큰 삭제 완료');
      return true;
    } catch (e) {
      print('❌ 토큰 삭제 실패: $e');
      return false;
    }
  }
}
```

### 3.3 알림 관리

```dart
class NotificationManager {
  // 알림 상태 조회
  static Future<Map<String, bool>> getNotificationStatus() async {
    try {
      final systemEnabled = await Permission.notification.isGranted;
      final appEnabled = await _getAppPushSetting();
      
      return {
        'systemNotificationEnabled': systemEnabled,
        'appNotificationEnabled': appEnabled,
      };
    } catch (e) {
      print('❌ 알림 상태 조회 실패: $e');
      return {
        'systemNotificationEnabled': false,
        'appNotificationEnabled': false,
      };
    }
  }
  
  // 앱 푸시 설정 변경
  static Future<bool> setAppPushEnabled(bool enabled) async {
    try {
      await _prefs.setBool('app_push_enabled', enabled);
      
      // 푸시 알림 서비스에 설정 반영
      if (enabled) {
        await PushNotificationService.enablePush();
      } else {
        await PushNotificationService.disablePush();
      }
      
      print('✅ 앱 푸시 설정 변경 완료: $enabled');
      return true;
    } catch (e) {
      print('❌ 앱 푸시 설정 변경 실패: $e');
      return false;
    }
  }
  
  // 앱 설정 화면 열기
  static Future<bool> openAppSettings() async {
    try {
      await openAppSettings();
      return true;
    } catch (e) {
      print('❌ 앱 설정 열기 실패: $e');
      return false;
    }
  }
  
  static Future<bool> _getAppPushSetting() async {
    return _prefs.getBool('app_push_enabled') ?? false;
  }
}
```

## 4. 브릿지 핸들러 함수들

### 4.1 Identity 관련 핸들러

```dart
// 사용자 식별자 설정
Future<bool> handleSetUserIdentity(String userId) async {
  print('🔐 브릿지 메시지 수신 - setUserIdentity: $userId');
  
  if (userId.isEmpty) {
    print('❌ 유효하지 않은 사용자 식별자');
    return false;
  }
  
  final result = await UserIdentityManager.setUserIdentity(userId);
  
  if (result) {
    // 웹으로 성공 이벤트 전송 (선택사항)
    await _sendEventToWeb('onUserIdentitySet', {'userId': userId});
  }
  
  return result;
}

// 사용자 식별자 조회
Future<String?> handleGetUserIdentity() async {
  print('🔍 브릿지 메시지 수신 - getUserIdentity');
  return await UserIdentityManager.getUserIdentity();
}

// 사용자 식별자 삭제
Future<bool> handleClearUserIdentity() async {
  print('🗑️ 브릿지 메시지 수신 - clearUserIdentity');
  return await UserIdentityManager.clearUserIdentity();
}
```

### 4.2 토큰 관련 핸들러

```dart
// 토큰 저장
Future<bool> handleSaveAccessToken(String token) async {
  print('💾 브릿지 메시지 수신 - saveAccessToken');
  return await TokenManager.saveAccessToken(token);
}

// 토큰 조회
Future<String?> handleGetAccessToken() async {
  print('🔑 브릿지 메시지 수신 - getAccessToken');
  return await TokenManager.getAccessToken();
}

// 토큰 삭제
Future<bool> handleClearAccessToken() async {
  print('🗑️ 브릿지 메시지 수신 - clearAccessToken');
  return await TokenManager.clearAccessToken();
}
```

### 4.3 알림 관련 핸들러

```dart
// 알림 상태 조회
Future<Map<String, bool>> handleGetNotificationStatus() async {
  print('🔔 브릿지 메시지 수신 - getNotificationStatus');
  return await NotificationManager.getNotificationStatus();
}

// 앱 푸시 설정 변경
Future<bool> handleSetAppPushEnabled(bool enabled) async {
  print('🔔 브릿지 메시지 수신 - setAppPushEnabled: $enabled');
  return await NotificationManager.setAppPushEnabled(enabled);
}

// 앱 설정 화면 열기
Future<bool> handleOpenAppSettings() async {
  print('⚙️ 브릿지 메시지 수신 - openAppSettings');
  return await NotificationManager.openAppSettings();
}
```

## 5. 웹으로 이벤트 전송

### 5.1 Native → Web 이벤트 전송

```dart
// 웹으로 이벤트 전송
Future<void> _sendEventToWeb(String eventName, Map<String, dynamic> data) async {
  try {
    final eventData = jsonEncode(data);
    final jsCode = '''
      window.dispatchEvent(new CustomEvent('$eventName', {
        detail: $eventData
      }));
    ''';
    
    await webViewController.evaluateJavascript(source: jsCode);
    print('✅ 웹 이벤트 전송 완료: $eventName');
  } catch (e) {
    print('❌ 웹 이벤트 전송 실패: $e');
  }
}

// 권한 변경 이벤트 전송
Future<void> sendPermissionChangeEvent(bool hasPermission) async {
  await _sendEventToWeb('onPermissionChanged', {
    'hasNotificationPermission': hasPermission,
    'timestamp': DateTime.now().toIso8601String(),
  });
}
```

## 6. 푸시 알림 서비스 연동

### 6.1 Firebase Cloud Messaging 연동

```dart
class PushNotificationService {
  static FirebaseMessaging? _messaging;
  
  // 사용자 식별자 등록
  static Future<void> registerUserIdentity(String userId) async {
    try {
      _messaging = FirebaseMessaging.instance;
      
      // FCM 토큰 획득
      String? token = await _messaging!.getToken();
      
      // 서버에 사용자 식별자와 FCM 토큰 등록
      await _registerToServer(userId, token);
      
      print('✅ 푸시 사용자 식별자 등록 완료: $userId');
    } catch (e) {
      print('❌ 푸시 사용자 식별자 등록 실패: $e');
    }
  }
  
  // 사용자 식별자 해제
  static Future<void> unregisterUserIdentity() async {
    try {
      // 서버에서 사용자 식별자 해제
      await _unregisterFromServer();
      
      print('✅ 푸시 사용자 식별자 해제 완료');
    } catch (e) {
      print('❌ 푸시 사용자 식별자 해제 실패: $e');
    }
  }
  
  static Future<void> _registerToServer(String userId, String? fcmToken) async {
    // 서버 API 호출하여 사용자 식별자와 FCM 토큰 등록
    // 예: POST /api/push/register
  }
  
  static Future<void> _unregisterFromServer() async {
    // 서버 API 호출하여 사용자 식별자 해제
    // 예: POST /api/push/unregister
  }
}
```

## 7. 디버깅 및 로깅

### 7.1 브릿지 통신 로그

```dart
class BridgeLogger {
  static void logBridgeCall(String functionName, dynamic params, dynamic result) {
    if (kDebugMode) {
      print('🌉 Bridge Call: $functionName');
      print('  Parameters: $params');
      print('  Result: $result');
    }
  }
  
  static void logBridgeError(String functionName, dynamic error) {
    print('❌ Bridge Error in $functionName: $error');
  }
}
```

## 8. 테스트

### 8.1 브릿지 통신 테스트

```dart
class BridgeTestManager {
  static Future<void> testAllBridgeFunctions() async {
    print('🧪 브릿지 통신 테스트 시작');
    
    // 1. Identity 테스트
    await handleSetUserIdentity('test_user_123');
    final userId = await handleGetUserIdentity();
    print('Identity 테스트 결과: $userId');
    
    // 2. 토큰 테스트
    await handleSaveAccessToken('test_token_123');
    final token = await handleGetAccessToken();
    print('토큰 테스트 결과: $token');
    
    // 3. 알림 테스트
    final notificationStatus = await handleGetNotificationStatus();
    print('알림 상태 테스트 결과: $notificationStatus');
    
    print('🧪 브릿지 통신 테스트 완료');
  }
}
```

## 9. 보안 고려사항

1. **토큰 암호화**: 민감한 토큰은 암호화하여 저장
2. **입력 검증**: 웹에서 전달받은 데이터 검증
3. **권한 확인**: 각 기능 실행 전 필요한 권한 확인
4. **오류 처리**: 모든 브릿지 함수에서 예외 처리 구현

이 가이드를 따라 구현하면 웹에서 네이티브 앱으로 사용자 식별자를 안전하게 전달할 수 있습니다. 