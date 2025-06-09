"use client";

import "./map.css";
import { Maps } from "dabeeomaps";
import { useCallback, useRef, useState } from "react";
import Map from "./components/Map";

export const dabeeoMaps = new Maps();

function MapPage() {
  const mapDataRef = useRef(null);     // ① 지도 메타데이터 캐싱
  const mapRef = useRef(null);         // ② 지도를 담아 두는 ref

  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(false);

  /** 최초 한 번만 Dabeeo mapData 내려받기 */
  const getMapData = useCallback(async () => {
    if (mapDataRef.current) return mapDataRef.current;
    mapDataRef.current = await dabeeoMaps.getMapData({
      clientId: "6SMcBQHtQYAba-ORgNyKfZ",
      clientSecret: "6337f358a2dc9752e96973b1607e163f",
    });
    return mapDataRef.current;
  }, []);

  /** 지도를 생성해서 ref에 보관 */
  const addMap = useCallback(
    async (parent) => {
      if (mapRef.current) return mapRef.current;

      const mapContainer = document.createElement("div");
      mapContainer.style.width = "80%";
      mapContainer.style.height = "100%";
      mapContainer.classList.add("map");
      // mapContainer.classList.add("map" + count); // count에 따라 클래스 이름 변경
      parent.appendChild(mapContainer);

      setLoading(true);
      
      const mapData = await getMapData();
      const mapOption = {};

      mapRef.current = await dabeeoMaps.showMap(
        mapContainer,
        mapOption,
        mapData,
      );
      setLoading(false);
      return mapRef.current;
    },
    [getMapData],
  );

  /** 지도 제거 */
  const removeMap = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    map.context.cleanup();
    document.querySelector(".map")?.remove();
    mapRef.current = null;
  }, []);

  return (
    <div className="map-page">
      {loading && <div>Loading...</div>}

      {/* 잘못 렌더링되던 부분 → 버튼 UI로 대체 */}
      {/* <div style={{ marginBottom: 12 }}>
        <button onClick={() => setCount((c) => (c === 1 ? 2 : 1))}>
          {count === 1 ? "Show map" : "Hide map"}
        </button>
        <button onClick={removeMap} disabled={!mapRef.current}>
          Remove map
        </button>
      </div> */}

      {/* {count === 2 ? ( */}
        <Map map={mapRef.current} addMap={addMap} setLoading={setLoading} />
      {/* ) : ( */}
        {/* <div>count: {count}</div> */}
      {/* )} */}
    </div>
  );
}

export default MapPage;