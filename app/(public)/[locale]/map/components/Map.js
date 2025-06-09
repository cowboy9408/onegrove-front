import { useEffect } from "react";
import styles from "./Map.module.css";

const Map = ({ map, addMap, setLoading }) => {
  useEffect(() => {
    const viewer = document.getElementById("viewer");
    if (!viewer) return;

    setTimeout(() => {
      const loadMap = async () => {
        const dabeeoMap = await addMap(viewer);
        if (!dabeeoMap) return;

        const floors = dabeeoMap.dataFloor?.getFloors?.();
        if (!floors) {
          console.error("Floors 정보가 없습니다.");
          return;
        }

        const floorList = document.getElementById("floorList");
        if (!floorList) return;
        floorList.innerHTML = "";

        floors.forEach((floor) => {
          const koName = floor.name.find((n) => n.lang === "ko");
          if (!koName) return;

          const item = document.createElement("div");
          item.classList.add(styles.floorItem);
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
    }, 300);

  }, [addMap, map, setLoading]);

  return (
    <div className={styles.map} id="viewer">
      <div className={styles.floorList} id="floorList" />
    </div>
  );
};

export default Map;