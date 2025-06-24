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
            camera: "3d", //change camera option  when rendering a map (default : "3d")
            // floor: "FL-vf3q07spbmsw8132", //change floor when rendering a map
            // language: "ko", // change language when rendering a map
            // showPoi: false,
            // spriteEnable: false,
            // spriteKeepRotation: true,
            controlOption: {
              zoom: 12,
              // tilt: 0,
              // pan: { x: 2000, y: 100 },
              // rotate: 0
            },
            controlRangeOption: {
              zoom : {
                min: 2, 
                max: 20
              },  
              rotate : {
                min: -100, 
                max: 100
              }, 
              tilt : {
                min: -60, 
                max: 60
              }, 
            }
        });

        const newMap = await dabeeoMaps.showMap(
          mapContainer,
          mapOption,
          mapData
        );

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

    map.context.cleanup();
    document.querySelector(".map")?.remove();
    mapRef.current = null;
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