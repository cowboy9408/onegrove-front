import { useEffect } from "react";
import styles from "./Map.module.css";

const Map = ({ map, mapData, addMap, removeMap, setLoading }) => {
  useEffect(() => {
    // 클로저를 활용한 취소 플래그입니다. 비동기 작업 도중 컴포넌트가 언마운트될 경우,
    // 후속 작업(예: 상태 업데이트)을 중단하여 메모리 누수를 방지합니다.
    let isCancelled = false;

    const viewer = document.getElementById("viewer");
    if (!viewer) return;

    // 지도를 비동기적으로 로드하고 설정하는 메인 함수입니다.
    const loadMap = async () => {
      // 부모 컴포넌트로부터 전달받은 addMap 함수를 호출하여 지도 객체를 생성하고 받아옵니다.
      const dabeeoMap = await addMap(viewer);

      // 작업 취소, 지도 객체 또는 지도 데이터 부재 시 후속 로직을 실행하지 않고 종료합니다.
      if (isCancelled || !dabeeoMap || !mapData) {
        return;
      }

      // 지도 데이터로부터 층별 정보를 가져옵니다 (다양한 방법 시도)
      let floors = null;

      // 방법 1: mapData.floors 직접 접근
      if (mapData.floors && mapData.floors.length > 0) {
        floors = mapData.floors;
        console.log("Map.js - 방법 1 성공: mapData.floors 사용");
      }
      // 방법 2: dataFloor.getFloors() 메서드 사용
      else if (
        mapData.dataFloor &&
        typeof mapData.dataFloor.getFloors === "function"
      ) {
        floors = mapData.dataFloor.getFloors();
        if (floors && floors.length > 0) {
          console.log("Map.js - 방법 2 성공: dataFloor.getFloors() 사용");
        }
      }
      // 방법 3: dataFloor 직접 접근
      else if (mapData.dataFloor && mapData.dataFloor.floors) {
        floors = mapData.dataFloor.floors;
        if (floors && floors.length > 0) {
          console.log("Map.js - 방법 3 성공: dataFloor.floors 사용");
        }
      }

      // 층별 정보가 없으면 플로어 리스트를 숨기고 종료합니다.
      if (!floors || floors.length === 0) {
        console.log("Map.js - Floors 정보가 없어서 플로어 리스트를 숨깁니다.");
        const floorList = document.getElementById("floorList");
        if (floorList) {
          floorList.style.display = "none";
        }
        return;
      }

      // 층별 목록을 표시할 DOM 요소를 찾습니다.
      const floorList = document.getElementById("floorList");
      if (!floorList) return;
      // 목록을 새로 그리기 전에 기존 내용을 모두 지웁니다.
      floorList.innerHTML = "";

      // 각 층에 대한 UI 요소를 생성합니다.
      floors.forEach((floor) => {
        // 반복문 실행 중 언마운트가 발생하면 작업을 중단합니다.
        if (isCancelled) return;

        // 층 이름 중 한국어(ko) 이름을 찾습니다.
        const koName = floor.name.find((n) => n.lang === "ko");
        if (!koName) return; // 한국어 이름이 없으면 해당 층은 건너뜁니다.

        // 층 이름을 표시할 div 요소를 생성합니다.
        const item = document.createElement("div");
        item.classList.add(styles.floorItem); // CSS 모듈의 스타일을 적용합니다.
        item.innerText = koName.text;

        // 각 층 아이템에 클릭 이벤트를 추가합니다.
        item.addEventListener("click", async () => {
          // 클릭 시 로딩 상태를 활성화하고, 지도 라이브러리의 층 변경 함수를 호출합니다.
          setLoading(true);
          await dabeeoMap.context.changeFloor(floor.id);
          setLoading(false);
        });

        // 생성된 층 아이템을 층 목록에 추가합니다.
        floorList.appendChild(item);
      });
    };

    // 컴포넌트가 마운트되거나 의존성이 변경되었을 때 지도 로드 함수를 실행합니다.
    loadMap();

    // useEffect의 정리(cleanup) 함수입니다. 컴포넌트가 언마운트되거나,
    // 의존성 변경으로 인해 이펙트가 다시 실행되기 직전에 호출됩니다.
    return () => {
      // 비동기 작업 중단 신호를 보내기 위해 플래그를 true로 설정합니다.
      isCancelled = true;
      // 부모로부터 받은 removeMap 함수를 호출하여 지도 관련 리소스를 정리합니다.
      removeMap();
    };
  }, [addMap, removeMap, map, mapData, setLoading]); // 의존성 배열

  return (
    <div className={styles.map} id="viewer">
      {/* 층 목록이 동적으로 채워질 컨테이너 */}
      <div className={styles.floorList} id="floorList" />
    </div>
  );
};

export default Map;
