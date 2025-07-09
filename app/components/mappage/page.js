"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, useEffect } from "react";

// 클라이언트 전용 지도 인스턴스 초기화
let dabeeoMaps = null;
if (typeof window !== "undefined") {
  const { Maps } = require("dabeeomaps");
  dabeeoMaps = new Maps();
}

const MapComponent = dynamic(() => import("./Map"), { ssr: false });

function MapPage() {
  const mapDataRef = useRef(null);
  const mapRef = useRef(null);
  const isMapAdding = useRef(false);
  const panCheckIntervalRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const getMapData = useCallback(async () => {
    if (mapDataRef.current) return mapDataRef.current;
    if (!dabeeoMaps) return null;

    mapDataRef.current = await dabeeoMaps.getMapData({
      clientId: "6SMcBQHtQYAba-ORgNyKfZ",
      clientSecret: "6337f358a2dc9752e96973b1607e163f",
    });
    return mapDataRef.current;
  }, []);

  const addMap = useCallback(
    async (parent) => {
      if (isMapAdding.current || mapRef.current) {
        return mapRef.current;
      }

      try {
        isMapAdding.current = true;
        setLoading(true);

        const existing = parent.querySelector(".map");
        if (existing) parent.removeChild(existing);

        const mapContainer = document.createElement("div");
        mapContainer.style.width = "100%";
        mapContainer.style.height = "100%";
        mapContainer.style.minHeight = "300px"; // 팝업에서 높이 보장
        mapContainer.classList.add("map");
        parent.appendChild(mapContainer);

        const mapData = await getMapData();
        if (!mapData) return;

        // const mapOption = {}; // 필요한 옵션 설정 가능

        const mapOption = Object.assign({
            camera: "2d", //change camera option  when rendering a map (default : "3d")
            // floor: "FL-vf3q07spbmsw8132", //change floor when rendering a map
            // language: "ko", // change language when rendering a map
            // showPoi: false,
            // spriteEnable: false,
            // spriteKeepRotation: true,
            controlOption: {
              // zoom: 12,
              // tilt: 0,
              // pan: { x: 2000, y: 100 },
              // rotate: 0
            }
            // controlRangeOption은 지원되지 않는 옵션이므로 제거
        });

        const newMap = await dabeeoMaps.showMap(
          mapContainer,
          mapOption,
          mapData
        );

        // 지도 로드 후 줌/이동 제한 적용
        if (newMap && newMap.context) {
          const minZoom = 5;
          const maxZoom = 18;
          
          // 마우스 휠 이벤트로 줌 제한
          mapContainer.addEventListener('wheel', (e) => {
            if (typeof newMap.context.getZoom === 'function' && typeof newMap.context.setZoom === 'function') {
              setTimeout(() => {
                const currentZoom = newMap.context.getZoom();
                
                if (currentZoom < minZoom) {
                  newMap.context.setZoom(minZoom);
                }
                if (currentZoom > maxZoom) {
                  newMap.context.setZoom(maxZoom);
                }
              }, 50);
            }
          });

          // 터치 제스처 이벤트로 줌 제한 (모바일)
          mapContainer.addEventListener('touchend', () => {
            if (typeof newMap.context.getZoom === 'function' && typeof newMap.context.setZoom === 'function') {
              setTimeout(() => {
                const currentZoom = newMap.context.getZoom();
                
                if (currentZoom < minZoom) {
                  newMap.context.setZoom(minZoom);
                }
                if (currentZoom > maxZoom) {
                  newMap.context.setZoom(maxZoom);
                }
              }, 100);
            }
          });

          // 이동 범위 제한을 위한 주기적 체크
          if (panCheckIntervalRef.current) {
            clearInterval(panCheckIntervalRef.current);
          }
          
          panCheckIntervalRef.current = setInterval(() => {
            if (!mapRef.current) {
              clearInterval(panCheckIntervalRef.current);
              panCheckIntervalRef.current = null;
              return;
            }

            if (typeof newMap.context.getPan === 'function' && typeof newMap.context.setPan === 'function') {
              const currentPan = newMap.context.getPan();
              const containerRect = mapContainer.getBoundingClientRect();
              
              // 이동 범위 제한 (컨테이너 크기의 30% 내에서만 이동 가능)
              const maxPanX = containerRect.width * 0.3;
              const maxPanY = containerRect.height * 0.3;
              
              let needsUpdate = false;
              let newPan = { ...currentPan };
              
              if (currentPan.x < -maxPanX) {
                newPan.x = -maxPanX;
                needsUpdate = true;
              }
              if (currentPan.x > maxPanX) {
                newPan.x = maxPanX;
                needsUpdate = true;
              }
              if (currentPan.y < -maxPanY) {
                newPan.y = -maxPanY;
                needsUpdate = true;
              }
              if (currentPan.y > maxPanY) {
                newPan.y = maxPanY;
                needsUpdate = true;
              }
              
              if (needsUpdate) {
                newMap.context.setPan(newPan);
              }
            }
          }, 200);

          console.log("줌 레벨 제한 (5-18) 및 이동 범위 제한 적용됨");
        }

        mapRef.current = newMap;
        console.log("map load");
        return newMap;
      } catch (error) {
        console.error("맵을 추가하는 중 에러 발생:", error);
      } finally {
        isMapAdding.current = false;
        setLoading(false);
      }
    },
    [getMapData]
  );

  const removeMap = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;

    // interval 정리
    if (panCheckIntervalRef.current) {
      clearInterval(panCheckIntervalRef.current);
      panCheckIntervalRef.current = null;
    }

    // 추가된 이벤트 리스너들 정리
    const mapContainer = document.querySelector(".map");
    if (mapContainer) {
      // 복제된 노드로 교체하여 모든 이벤트 리스너 제거
      const newMapContainer = mapContainer.cloneNode(true);
      mapContainer.parentNode?.replaceChild(newMapContainer, mapContainer);
    }

    map.context.cleanup();
    document.querySelector(".map")?.remove();
    mapRef.current = null;
    
    console.log("지도 및 이벤트 리스너 정리 완료");
  }, []);

  // DOM 렌더 후 크기 측정 가능할 때 addMap 실행
  useEffect(() => {
    const parent = document.querySelector(".map-page");
    if (!parent) return;

    const observer = new ResizeObserver(() => {
      addMap(parent);
    });

    observer.observe(parent);
    return () => observer.disconnect();
  }, [addMap]);

  return (
    <div className="map-page relative h-[calc(100vh-340px)]">
      {loading && <div>지도 로딩 중...</div>}

      <MapComponent
        map={mapRef.current}
        mapData={mapDataRef.current}
        addMap={addMap}
        removeMap={removeMap}
        setLoading={setLoading}
      />
    </div>
  );
}

export default MapPage;