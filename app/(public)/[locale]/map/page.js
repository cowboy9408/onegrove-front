"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, useEffect } from "react";

// Maps 인스턴스를 클라이언트에서만 생성
let dabeeoMaps = null;
if (typeof window !== "undefined") {
  const { Maps } = require("dabeeomaps");
  dabeeoMaps = new Maps();
}

const MapComponent = dynamic(() => import("./components/Map"), { ssr: false });

function MapPage() {
  const mapDataRef = useRef(null);
  const mapRef = useRef(null);
  const [count, setCount] = useState(1);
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
      if (mapRef.current || !dabeeoMaps) return mapRef.current;

      const existing = parent.querySelector(".map");
      if (existing) parent.removeChild(existing);

      const mapContainer = document.createElement("div");
      mapContainer.style.width = "80%";
      mapContainer.style.height = "100%";
      mapContainer.classList.add("map");
      parent.appendChild(mapContainer);

      setLoading(true);

      const mapData = await getMapData();
      if (!mapData) return;

      const mapOption = {};

      mapRef.current = await dabeeoMaps.showMap(mapContainer, mapOption, mapData);
      setLoading(false);
      return mapRef.current;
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

  return (
    <div className="map-page relative mt-[120px] h-[calc(100vh-340px)]">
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
      <MapComponent map={mapRef.current} addMap={addMap} setLoading={setLoading} />
      {/* <div>count: {count}</div> */}
    </div>
  );
}

export default MapPage;