"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, useEffect } from "react";

// Maps 인스턴스를 클라이언트에서만 생성
let dabeeoMaps = null;
if (typeof window !== "undefined") {
  const { Maps } = require("dabeeomaps");
  dabeeoMaps = new Maps();
}

const MapComponent = dynamic(() => import("./Map"), { ssr: false });

function MapPage() {
  const mapDataRef = useRef(null);
  const mapRef = useRef(null);
  // 지도 생성 함수(addMap)가 동시에 여러 번 호출되는 것을 방지하기 위한 '잠금(lock)' ref입니다.
  const isMapAdding = useRef(false);
  // 로딩 상태를 관리하여 사용자에게 피드백을 줍니다.
  const [loading, setLoading] = useState(false);

  const getMapData = useCallback(async () => {
    if (mapDataRef.current) return mapDataRef.current;
    if (!dabeeoMaps) return null;

    mapDataRef.current = await dabeeoMaps.getMapData({
      clientId: "6SMcBQHtQYAba-ORgNyKfZ", // 클라이언트 ID
      clientSecret: "6337f358a2dc9752e96973b1607e163f", // 클라이언트 시크릿
    });
    return mapDataRef.current;
  }, []);

  // 지도를 생성하고 화면에 추가하는 함수입니다.
  const addMap = useCallback(
    async (parent) => {
      // 지도가 이미 생성 중이거나, 이미 존재한다면 중복 생성을 막고 기존 지도 인스턴스를 반환합니다.
      if (isMapAdding.current || mapRef.current) {
        return mapRef.current;
      }

      // 에러 발생에 대비하여 try...catch...finally 구문을 사용합니다.
      try {
        // 잠금을 활성화하여 다른 호출이 들어오지 못하게 막습니다.
        isMapAdding.current = true;
        setLoading(true);

        // 부모 요소에 기존 지도 엘리먼트가 있으면 제거합니다.
        const existing = parent.querySelector(".map");
        if (existing) parent.removeChild(existing);

        // 지도가 그려질 div 컨테이너를 동적으로 생성합니다.
        const mapContainer = document.createElement("div");
        mapContainer.style.width = "100%";
        mapContainer.style.height = "80%";
        mapContainer.classList.add("map");
        parent.appendChild(mapContainer);

        // 지도 데이터를 가져옵니다.
        const mapData = await getMapData();
        if (!mapData) {
          // 데이터가 없으면 함수를 종료합니다.
          return;
        }

        const mapOption = {
          // controlRangeOption : {
          //     zoom : {
          //         min:7,
          //         max:20
          //     },
          //     rotate : {
          //         min:30,
          //         max:50
          //     },
          //     tilt : {
          //         min:30,
          //         max:50
          //     },
          // },
          // mouseOption : {
          //     enableZoom : true,
          //     enableRotate : true,
          //     enablePan : true,
          //     buttonOption : {
          //         left : 'PAN',
          //         middle : 'ZOOM',
          //         right : 'ROTATE'
          //     }
          // },
          // touchOption : {
          //     enableZoom : true,
          //     enableRotate : true,
          //     enablePan : true,
          // }
        }; // 필요 시 지도 옵션을 설정합니다.

        // 지도 라이브러리의 showMap 함수를 호출하여 지도를 실제로 화면에 표시합니다.
        const newMap = await dabeeoMaps.showMap(
          mapContainer,
          mapOption,
          mapData
        );
        // 생성된 지도 인스턴스를 ref에 저장합니다.
        mapRef.current = newMap;
        console.log("map load");
        return newMap;
      } catch (error) {
        console.error("맵을 추가하는 중 에러 발생:", error);
      } finally {
        // 로직이 성공하든, 실패하든 항상 실행되는 블록입니다.
        // 잠금을 해제하고 로딩 상태를 종료합니다.
        isMapAdding.current = false;
        setLoading(false);
      }
    },
    [getMapData] // getMapData 함수가 변경될 때만 이 함수를 재생성합니다.
  );

  const removeMap = useCallback(() => {
    const map = mapRef.current;
    if (!map) return; // 지도 인스턴스가 없으면 아무것도 하지 않습니다.

    map.context.cleanup(); // 지도 라이브러리에서 제공하는 정리(cleanup) 함수를 호출합니다.
    document.querySelector(".map")?.remove(); // 지도 DOM 엘리먼트를 제거합니다.
    mapRef.current = null; // 지도 인스턴스 참조를 제거합니다.
  }, []);

  return (
    <div className="map-page relative h-[calc(100vh-340px)]">
      {loading && <div>Loading...</div>}

      {/* <div style={{ marginBottom: 12 }}>
        <button onClick={() => setCount((c) => (c === 1 ? 2 : 1))}>
          {count === 1 ? "Show map" : "Hide map"}
        </button>
        <button onClick={removeMap} disabled={!mapRef.current}>
          Remove map
        </button>
      </div> */}

      {/* 항상 렌더링하도록 설정. 내부에서 map 존재 여부로 처리 */}
      <MapComponent
        map={mapRef.current}
        mapData={mapDataRef.current}
        addMap={addMap}
        removeMap={removeMap}
        setLoading={setLoading}
      />
      {/* <div>count: {count}</div> */}
    </div>
  );
}

export default MapPage;
