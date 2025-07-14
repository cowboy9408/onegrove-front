# MapPage 컴포넌트 사용법

## 개요
dabeeomaps를 활용한 지도 컴포넌트로, 클릭 시 층 정보와 위치 정보를 모달로 표시하는 기능을 제공합니다.

## 기본 사용법

```javascript
import MapPage from './components/mappage/page';

// 기본 사용
<MapPage />
```

## 파라미터 설정

### Props

| 속성 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `initialFloor` | string | null | 초기 표시할 층 정보 (층 이름으로 자동 매칭) |
| `targetLocation` | string | null | 초기 이동할 지점명 (POI 이름으로 자동 매칭) |
| `showLocationInfo` | boolean | true | 클릭 시 위치 정보 모달 표시 여부 |
| `enableFloorSwitcher` | boolean | true | 층 변경 버튼 표시 여부 |
| `onMapClick` | function | null | 지도 클릭 시 호출되는 콜백 함수 |
| `mapOptions` | object | {} | dabeeomaps 추가 설정 옵션 |

### 사용 예시

```javascript
// 1. 특정 층으로 시작하고 위치 정보 모달 비활성화
<MapPage 
  initialFloor="B1F" 
  showLocationInfo={false}
/>

// 2. 층 변경 기능 비활성화
<MapPage 
  enableFloorSwitcher={false}
/>

// 3. 특정 지점으로 자동 이동 (층 정보와 함께)
<MapPage 
  initialFloor="B1F"
  targetLocation="원그로브"
/>

// 4. 주소 정보 파싱 활용 (brandInfo.js 스타일)
const parseAddress = (address) => {
  const parts = address.trim().split(' ');
  return {
    locationName: parts[0],  // "원그로브"
    floorInfo: parts[1]      // "B1F"
  };
};

const { locationName, floorInfo } = parseAddress("원그로브 B1F");

<MapPage 
  initialFloor={floorInfo}
  targetLocation={locationName}
/>

// 5. 사용자 정의 클릭 이벤트 처리
<MapPage 
  onMapClick={(data) => {
    console.log('클릭 위치:', data.positionInfo);
    console.log('층 정보:', data.floorInfo);
    // 사용자 정의 처리 로직
  }}
/>

// 6. 지도 추가 옵션 설정
<MapPage 
  mapOptions={{
    controlOption: {
      zoom: 20
    },
    showPoi: false
  }}
/>

// 7. 키오스크 모드 (모든 컨트롤 비활성화, 클릭 정보만 표시)
<MapPage 
  enableFloorSwitcher={false}
  showLocationInfo={true}
  onMapClick={(data) => {
    // 키오스크 전용 처리
    alert(`현재 층: ${data.floorInfo.name}\n위치: ${data.positionInfo.worldX}, ${data.positionInfo.worldY}`);
  }}
/>
```

## 클릭 데이터 구조

`onMapClick` 콜백에서 받는 데이터 구조:

```javascript
{
  floorInfo: {
    id: "floor-1",           // 층 ID
    name: "1층",             // 층 이름 (한국어)
    level: "1"               // 층 레벨
  },
  positionInfo: {
    screenX: 100,            // 화면 X 좌표
    screenY: 200,            // 화면 Y 좌표
    worldX: 1000.5,          // 월드 X 좌표
    worldY: 2000.3,          // 월드 Y 좌표
    timestamp: "2024-01-01 10:30:00"  // 클릭 시간
  }
}
```

## 브랜드 정보 활용 예시 (brandInfo.js)

```javascript
// 브랜드 정보에서 주소 기반 지도 표시 (detailData?.name 활용)
function BrandInfo({ data, detailData }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mapSettings, setMapSettings] = useState({
    initialFloor: null,
    targetLocation: null
  });

  // 주소 파싱 함수 (detailData?.name 우선 사용)
  const parseAddress = (address) => {
    if (!address) return { locationName: null, floorInfo: null };
    
    const parts = address.trim().split(' ');
    if (parts.length < 2) return { locationName: null, floorInfo: null };
    
    return {
      locationName: detailData?.name ? detailData.name.trim() : parts[0], // 상세 데이터 이름 우선 사용
      floorInfo: parts[1]     // 층 정보
    };
  };

  const showModal = () => {
    const { locationName, floorInfo } = parseAddress(data?.address);
    
    setMapSettings({
      initialFloor: floorInfo,    // 층 자동 매칭
      targetLocation: locationName // 지점 자동 이동 (detailData?.name 사용)
    });
    
    setIsModalOpen(true);
  };

  return (
    <div>
      <address onClick={showModal}>
        {data?.address}
        <LocationIcon />
      </address>
      
      <Modal open={isModalOpen} onCancel={() => setIsModalOpen(false)}>
        <MapPage 
          initialFloor={mapSettings.initialFloor}
          targetLocation={mapSettings.targetLocation}
        />
      </Modal>
    </div>
  );
}

// lifestyle detail page에서 사용
<BrandInfo data={currentData?.brandInfo} detailData={detailData} />
```

## 키오스크 활용 예시

```javascript
// 키오스크용 지도 컴포넌트
function KioskMap() {
  const handleLocationClick = (data) => {
    // 위치 정보를 다른 시스템으로 전송
    sendLocationToKiosk({
      floor: data.floorInfo.name,
      coordinates: {
        x: data.positionInfo.worldX,
        y: data.positionInfo.worldY
      }
    });
  };

  return (
    <MapPage 
      enableFloorSwitcher={false}
      showLocationInfo={true}
      onMapClick={handleLocationClick}
      mapOptions={{
        controlOption: {
          zoom: 18
        }
      }}
    />
  );
}
```

## 참고사항

- `dabeeomaps` 라이브러리의 클릭 이벤트를 활용하여 구현
- 모달 스타일은 `Map.module.css`에서 수정 가능
- 층 정보는 mapData에서 자동으로 추출
- 에러 처리 및 로딩 상태 관리 포함

### 새로운 기능

- **층 자동 매칭**: `initialFloor`에 층 이름을 전달하면 자동으로 해당 층으로 이동 (대소문자 구분 없음)
- **지점 자동 이동**: `targetLocation`에 지점명을 전달하면 자동으로 해당 POI 위치로 이동
- **주소 파싱 지원**: "원그로브 B1F" 형태의 주소를 자동으로 파싱하여 지점명과 층 정보로 분리
- **POI 하이라이트**: 매칭된 지점은 자동으로 하이라이트 표시

### 매칭 규칙

- **층 매칭**: 한국어 층 이름과 전달받은 층 정보를 포함 관계로 매칭 (예: "B1F" ↔ "지하 1층")
- **지점 매칭**: 다단계 비교를 통한 정확한 매칭
  1. **완전 일치**: 정규화된 텍스트가 완전히 일치
  2. **포함 관계**: 양방향 포함 관계 확인
  3. **단어 단위**: 공백으로 분리된 단어들 간 비교
- **텍스트 정규화**: 
  - 앞뒤 공백 제거 (`trim()`)
  - 대소문자 통일 (`toLowerCase()`)
  - 특수문자 제거 (`replace(/[^\w\s가-힣]/g, '')`)
  - 연속된 공백을 하나로 변환
- **상점명 우선순위**: `detailData?.name` > `data?.address` 첫 번째 단어

### 지점 매칭 예시

```javascript
// 예시 1: 완전 일치
detailData?.name: "스타벅스"
POI 이름: "스타벅스"
결과: ✅ 완전 일치

// 예시 2: 포함 관계 
detailData?.name: "맥도날드"
POI 이름: "맥도날드 원그로브점"
결과: ✅ 포함 관계 매칭

// 예시 3: 단어 단위 매칭
detailData?.name: "투썸플레이스 카페"
POI 이름: "투썸플레이스"
결과: ✅ 단어 단위 매칭

// 예시 4: 특수문자 제거 후 매칭
detailData?.name: "CU편의점"
POI 이름: "CU 편의점"
결과: ✅ 정규화 후 매칭
``` 