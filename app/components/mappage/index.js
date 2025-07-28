"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, useEffect } from "react";
import { useLocale } from "next-intl";
import Loading from "@/app/components/common/loading";

// Maps 인스턴스를 클라이언트에서만 생성
let dabeeoMaps = null;
if (typeof window !== "undefined") {
  const { Maps } = require("dabeeomaps");
  dabeeoMaps = new Maps();
}

const MapComponent = dynamic(() => import("./Map"), { ssr: false });

function MapPage({ 
  initialFloor = null,
  targetLocation = null,
  showLocationInfo = true,
  enableFloorSwitcher = true,
  onMapClick = null,
  mapOptions = {} 
}) {
  const mapDataRef = useRef(null);
  const mapRef = useRef(null);
  const isMapAdding = useRef(false);
  const [loading, setLoading] = useState(false);
  const [matchedFloorId, setMatchedFloorId] = useState(null);
  const currentLocale = useLocale();

  const getMapData = useCallback(async () => {
    if (mapDataRef.current) return mapDataRef.current;
    if (!dabeeoMaps) return null;

    mapDataRef.current = await dabeeoMaps.getMapData({
      clientId: "6SMcBQHtQYAba-ORgNyKfZ",
      clientSecret: "6337f358a2dc9752e96973b1607e163f",
    });
    return mapDataRef.current;
  }, []);

  // 지도를 생성하고 화면에 추가하는 함수입니다.
  const addMap = useCallback(
    async (parent) => {
      if (isMapAdding.current || mapRef.current) {
        return mapRef.current;
      }

      // 에러 발생에 대비하여 try...catch...finally 구문을 사용합니다.
      try {
        // 잠금을 활성화하여 다른 호출이 들어오지 못하게 막습니다.
        isMapAdding.current = true;
        setLoading(true);

        const existing = parent.querySelector(".map");
        if (existing) parent.removeChild(existing);

        const mapContainer = document.createElement("div");
        mapContainer.style.width = "100%";
        mapContainer.style.height = "100%";
        mapContainer.style.minHeight = "300px"; // 팝업에서 높이 보장
        mapContainer.style.backgroundColor = "#FAFAFA";
        mapContainer.style.cursor = "grab";
        mapContainer.classList.add("map");
        parent.appendChild(mapContainer);

        const mapData = await getMapData();
        if (!mapData) {
          console.error("맵 데이터를 가져올 수 없습니다.");
          return;
        }

        // mapData 구조 확인을 위한 상세 로그
        console.log("전체 mapData 구조:", mapData);
        // console.log("mapData.floors:", mapData.floors);
        // console.log("mapData.dataFloor:", mapData.dataFloor);

        // 다양한 방법으로 floors 데이터 접근 시도
        let floors = null;
        let defaultFloor = null;

        // 방법 1: mapData.floors 직접 접근
        if (mapData.floors && mapData.floors.length > 0) {
          floors = mapData.floors;
          defaultFloor = floors[0].id;
          // console.log("방법 1 성공: mapData.floors 사용");
        }
        // 방법 2: dataFloor.getFloors() 메서드 사용
        else if (
          mapData.dataFloor &&
          typeof mapData.dataFloor.getFloors === "function"
        ) {
          floors = mapData.dataFloor.getFloors();
          if (floors && floors.length > 0) {
            defaultFloor = floors[0].id;
            // console.log("방법 2 성공: dataFloor.getFloors() 사용");
          }
        }
        // 방법 3: dataFloor 직접 접근
        else if (mapData.dataFloor && mapData.dataFloor.floors) {
          floors = mapData.dataFloor.floors;
          if (floors && floors.length > 0) {
            defaultFloor = floors[0].id;
            // console.log("방법 3 성공: dataFloor.floors 사용");
          }
        }
        // 방법 4: 기타 가능한 구조들
        else if (mapData.buildingData && mapData.buildingData.floors) {
          floors = mapData.buildingData.floors;
          if (floors && floors.length > 0) {
            defaultFloor = floors[0].id;
            // console.log("방법 4 성공: buildingData.floors 사용");
          }
        }

        // 모든 방법이 실패한 경우
        if (!floors || !defaultFloor) {
          console.error(
            "플로어 데이터를 찾을 수 없습니다. mapData 구조:",
            Object.keys(mapData)
          );
          // 기본 floor를 임시로 설정하여 지도라도 표시되도록 시도
          defaultFloor = "default-floor";
        }

        // DabeeMap API에서 지원하는 기본 옵션만 설정
        /**
         * @reference https://api-doc.dabeeomaps.com/interfaces/model_IMapOption.IMapOptions.html
         */
        const mapOption = {
          camera: "2d",
          language: currentLocale || "ko",
          showPoi: true,
          graphicLibrary: "2d", // 이 코드를 추가한 후에도 서버에서 에러가 나는지 확인 필요
          controlOption: {
            zoom: 19, // 권장하는 zoom level 입니다
            minZoom: 17, // 최소 줌 레벨
            maxZoom: 21.5, // 최대 줌 레벨
          },
          // 안전한 이벤트 처리를 위한 추가 설정
          eventOption: {
            wheel: false, // 휠 이벤트 비활성화 (직접 처리)
            drag: true,  // 드래그 이벤트 활성화
            zoom: false,  // 줌 이벤트 비활성화 (직접 처리)
            pan: true,   // 팬 이벤트 활성화
          },
          // 카메라 애니메이션 안정성을 위한 설정
          animationOption: {
            duration: 300, // 애니메이션 지속 시간 (ms)
            easing: "easeOutCubic", // 애니메이션 이징 함수
            enabled: true, // 애니메이션 활성화
          },
          // 내부 오류 방지를 위한 추가 설정
          renderOption: {
            antialias: true, // 안티앨리어싱 활성화
            preserveDrawingBuffer: false, // 성능 최적화
          }
        };

        // 층 정보 매칭 로직 - 기본값을 1층으로 설정
        const oneFloor = floors.find(floor => {
          const koName = floor.name.find(n => n.lang === currentLocale || "ko");
          return koName && koName.text === '1F';
        });
        let targetFloor = oneFloor ? oneFloor.id : defaultFloor;
        
        if (initialFloor && floors) {
          // 텍스트 정규화 함수
          const normalizeFloorText = (text) => {
            return text.trim().toLowerCase().replace(/[^\w가-힣]/g, '');
          };
          
          const normalizedInput = normalizeFloorText(initialFloor);
          
          // 매칭 후보들을 점수와 함께 수집
          const candidates = floors.map(floor => {
            const koName = floor.name.find(n => n.lang === currentLocale || "ko");
            if (!koName) return null;
            
            const normalizedFloorName = normalizeFloorText(koName.text);
            let score = 0;
            let matchType = '';
            
            // 1. 완전 일치 (최고 점수)
            if (normalizedFloorName === normalizedInput) {
              score = 100;
              matchType = '완전일치';
            }
            // 2. 시작/끝 일치 (높은 점수)
            else if (normalizedFloorName.startsWith(normalizedInput) || normalizedFloorName.endsWith(normalizedInput)) {
              score = 80;
              matchType = '시작/끝일치';
            }
            else if (normalizedInput.startsWith(normalizedFloorName) || normalizedInput.endsWith(normalizedFloorName)) {
              score = 75;
              matchType = '입력시작/끝일치';
            }
            // 3. 포함 관계 (더 긴 매칭이 높은 점수)
            else if (normalizedFloorName.includes(normalizedInput)) {
              score = 60 + normalizedInput.length;
              matchType = '포함관계(층→입력)';
            }
            else if (normalizedInput.includes(normalizedFloorName)) {
              score = 50 + normalizedFloorName.length;
              matchType = '포함관계(입력→층)';
            }
            
            return score > 0 ? {
              floor,
              score,
              matchType,
              floorName: koName.text,
              normalizedFloorName,
              normalizedInput
            } : null;
          }).filter(Boolean);
          
          // 점수 순으로 정렬 (높은 점수가 먼저)
          candidates.sort((a, b) => b.score - a.score);
          
          // console.log("층 매칭 후보들:", candidates.map(c => ({
          //   name: c.floorName,
          //   score: c.score,
          //   matchType: c.matchType
          // })));
          
          if (candidates.length > 0) {
            const bestMatch = candidates[0];
            targetFloor = bestMatch.floor.id;
            setMatchedFloorId(bestMatch.floor.id);
            // console.log("층 정보 매칭 성공:", initialFloor, "->", bestMatch.floor.id, 
            //            `(${bestMatch.floorName}, 점수: ${bestMatch.score}, 타입: ${bestMatch.matchType})`);
          } else {
            console.log("층 정보 매칭 실패, 1층으로 설정:", initialFloor);
            // 1층 찾기
            const oneFloor = floors.find(floor => {
              const koName = floor.name.find(n => n.lang === currentLocale || "ko");
              return koName && koName.text === '1F';
            });
            targetFloor = oneFloor ? oneFloor.id : defaultFloor;
          }
        }

        // floor가 정상적으로 찾아진 경우에만 추가
        if (targetFloor && targetFloor !== "default-floor") {
          mapOption.floor = targetFloor;
          // console.log("Floor 설정됨:", targetFloor);
        } else {
          console.log("Floor 설정 없이 지도 로드 시도");
        }

        // 사용자 정의 mapOptions 병합
        Object.assign(mapOption, mapOptions);

        console.log("맵 옵션:", mapOption);
        console.log("맵 데이터:", mapData);

        const newMap = await dabeeoMaps.showMap(
          mapContainer,
          mapOption,
          mapData
        );

        // 지도 로드 후 추가 제어 설정
        if (newMap && newMap.context) {
          // 줌 레벨 제한 설정 (지도 로드 완료 후 약간의 지연)
          setTimeout(() => {
            try {
              /**
               * @reference https://api-doc.dabeeomaps.com/classes/mapContext_Control.Control.html#setOption
               */
              newMap.control.setOption({
                controlRangeOption: {
                  zoom: {
                    min: 17,
                    max: 21.5,
                  },
                },
              });
              // console.log("줌 제한 설정 완료: min 17, max 21.5");
            } catch (error) {
              console.log("줌 제한 설정 중 오류:", error);
            }
          }, 500); // 500ms 지연

          // dabeeomaps 내부 오류 방지를 위한 안전한 설정
          try {
            // 지도 컨테이너에 직접 이벤트 리스너 추가 (API 이벤트 대신)
            const mapContainer = document.querySelector(".map");
            if (mapContainer) {
              let isProcessing = false;
              let processingTimeout = null;
              
              // 휠 이벤트 처리 (안전한 방식)
              const handleWheel = (event) => {
                if (isProcessing) {
                  event.preventDefault();
                  return;
                }
                
                isProcessing = true;
                
                if (processingTimeout) {
                  clearTimeout(processingTimeout);
                }
                
                processingTimeout = setTimeout(() => {
                  try {
                    if (newMap.control && typeof newMap.control.getCurrentZoom === "function") {
                      const currentZoom = newMap.control.getCurrentZoom();
                      
                      // 줌 레벨이 범위를 벗어나면 조정
                      if (currentZoom < 17 || currentZoom > 21.5) {
                        const targetZoom = currentZoom < 17 ? 17 : 21.5;
                        if (newMap.control && typeof newMap.control.changeZoom === "function") {
                          newMap.control.changeZoom({ 
                            zoom: targetZoom, 
                            transition: false 
                          });
                        }
                      }
                    }
                  } catch (error) {
                    console.log("휠 이벤트 처리 실패:", error.message);
                  } finally {
                    isProcessing = false;
                  }
                }, 100);
              };
              
              // 드래그 이벤트 처리 (안전한 방식)
              let isDragging = false;
              let dragTimeout = null;
              
              const handleMouseDown = () => {
                isDragging = true;
              };
              
              const handleMouseUp = () => {
                isDragging = false;
                
                if (dragTimeout) {
                  clearTimeout(dragTimeout);
                }
                
                dragTimeout = setTimeout(() => {
                  try {
                    if (newMap.control && typeof newMap.control.getCurrentZoom === "function") {
                      const currentZoom = newMap.control.getCurrentZoom();
                      if (currentZoom < 17 || currentZoom > 21.5) {
                        const targetZoom = currentZoom < 17 ? 17 : 21.5;
                        if (newMap.control && typeof newMap.control.changeZoom === "function") {
                          newMap.control.changeZoom({ 
                            zoom: targetZoom, 
                            transition: false 
                          });
                        }
                      }
                    }
                  } catch (error) {
                    console.log("드래그 이벤트 처리 실패:", error.message);
                  }
                }, 200);
              };
              
              // 이벤트 리스너 등록
              mapContainer.addEventListener('wheel', handleWheel, { passive: false });
              mapContainer.addEventListener('mousedown', handleMouseDown);
              mapContainer.addEventListener('mouseup', handleMouseUp);
              mapContainer.addEventListener('mouseleave', handleMouseUp);
              
              // 터치 이벤트도 처리
              mapContainer.addEventListener('touchstart', handleMouseDown);
              mapContainer.addEventListener('touchend', handleMouseUp);
              
              // console.log("안전한 DOM 이벤트 리스너 등록 완료");
            }
          } catch (error) {
            console.log("DOM 이벤트 리스너 등록 실패:", error);
          }
        }

        /**
         * zoomlevel 제한 설정은 newMap.control.setOption을 통해 설정할 수 있습니다.
         * @reference https://api-doc.dabeeomaps.com/classes/mapContext_Control.Control.html#setOption
         *
         * 그 외 별도 이벤트를 등록하고자 한다면 아래 문서를 참조해주세요
         * @reference https://api-sample.dabeeomaps.com/events
         *
         */

        mapRef.current = newMap;
        // console.log("map load with controls");
        return newMap;
      } catch (error) {
        console.error("맵을 추가하는 중 에러 발생:", error);
      } finally {
        isMapAdding.current = false;
        setLoading(false);
      }
    },
    [getMapData] // getMapData 함수가 변경될 때만 이 함수를 재생성합니다.
  );

  const removeMap = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;

    map.context.cleanup();
    document.querySelector(".map")?.remove();
    mapRef.current = null;
  }, []);

  // 지도는 cantainer 크기에 맞게 렌더링 되어 따로 observer 등록을 하지 않으셔도 됩니다.
  // DOM 렌더 후 크기 측정 가능할 때 addMap 실행
  // useEffect(() => {
  //   const parent = document.querySelector(".map-page");
  //   if (!parent) return;

  //   const observer = new ResizeObserver(() => {
  //     addMap(parent);
  //   });

  //   observer.observe(parent);
  //   return () => observer.disconnect();
  // }, [addMap]);

  return (
    <div className="map-page relative h-[calc(100vh-340px)] overflow-hidden">
      <Loading visible={loading} />

      <MapComponent
        map={mapRef.current}
        mapData={mapDataRef.current}
        addMap={addMap}
        removeMap={removeMap}
        setLoading={setLoading}
        showLocationInfo={showLocationInfo}
        enableFloorSwitcher={enableFloorSwitcher}
        onMapClick={onMapClick}
        targetLocation={targetLocation}
        matchedFloorId={matchedFloorId}
        lang={currentLocale || "ko"}
      />
    </div>
  );
}

export default MapPage; 