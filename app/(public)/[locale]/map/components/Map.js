import { useEffect, useRef } from "react";

const Map = ({ map, addMap, setLoading }) => {
  const hasMounted = useRef(false);

  useEffect(() => {
    const viewer = document.getElementById("viewer");

    // 이미 생성된 경우 중복 방지
    if (hasMounted.current) return;
    hasMounted.current = true;

    const loadMap = async () => {
      const dabeeoMap = await addMap(viewer);
      const floors = dabeeoMap?.dataFloor?.getFloors?.();
      if (!floors) {
        console.error("Floors 정보가 없습니다.");
        return;
      }

      const floorList = document.getElementById("floorList");
      floorList.innerHTML = "";

      floors.forEach((floor) => {
        const koName = floor.name.find((n) => n.lang === "ko");
        if (!koName) return;

        const item = document.createElement("div");
        item.className = "floorItem";
        item.innerText = koName.text;

        item.addEventListener("click", async () => {
          setLoading(true);
          await dabeeoMap.context.changeFloor(floor.id);
          setLoading(false);
        });

        floorList.appendChild(item);
      });
    };

    loadMap();
  }, [addMap, map, setLoading]);

  return (
    <div
      id="viewer"
      className="relative w-full flex border border-gray-300"
      style={{ height: "calc(100vh - 164px)" }} // 헤더 높이 제외
    >
      <div id="floorList" className="w-[20%]" />
    </div>
  );
};

export default Map;