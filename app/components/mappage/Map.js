import { useEffect, useState } from "react";
import styles from "./Map.module.css";

const Map = ({ 
  map, 
  mapData, 
  addMap, 
  removeMap, 
  setLoading, 
  showLocationInfo = true,
  enableFloorSwitcher = true,
  onMapClick = null,
  targetLocation = null,
  matchedFloorId = null,
  lang
}) => {
  const [modalInfo, setModalInfo] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentFloor, setCurrentFloor] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [highlightTagId, setHighlightTagId] = useState(null);
  const [targetPOI, setTargetPOI] = useState(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [originalTargetFloorId, setOriginalTargetFloorId] = useState(null);

  // 모달 닫기 함수
  const closeModal = () => {
    setShowModal(false);
    setModalInfo(null);
  };

  // 지도 초기화 함수
  const initializeMap = async (dabeeoMap) => {
    if (!dabeeoMap || !dabeeoMap.control) return;
    
    try {
      // 지도 로드 완료 후 충분한 대기 시간
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // 기본 zoom: 19로 설정 (안전한 방식)
      if (dabeeoMap.control && typeof dabeeoMap.control.set === "function") {
        await dabeeoMap.control.set({
          zoom: 19,
          transition: false // 애니메이션 비활성화로 안정성 확보
        });
        // 줌 설정 완료 후 잠시 대기
        await new Promise(resolve => setTimeout(resolve, 200));
        // console.log("지도 초기화 완료 - zoom: 19");
      }
    } catch (error) {
      console.log("지도 초기화 실패:", error.message);
    }
  };

  // 하이라이트 태그 제거 함수
  const removeHighlightTag = (dabeeoMap) => {
    if (dabeeoMap && dabeeoMap.tag) {
      try {
        // console.log("하이라이트 태그 제거 시작 - 현재 highlightTagId:", highlightTagId);
        
        // 1. 저장된 highlightTagId로 제거
        if (highlightTagId && typeof dabeeoMap.tag.clear === "function") {
          dabeeoMap.tag.clear(highlightTagId);
          // console.log("highlightTagId로 태그 제거 완료:", highlightTagId);
        }
        
        // 2. 모든 태그를 제거하는 방법도 시도
        if (typeof dabeeoMap.tag.clearAll === "function") {
          dabeeoMap.tag.clearAll();
          // console.log("clearAll로 모든 태그 제거 완료");
        }
        
        // 3. DOM에서 직접 하이라이트 태그 요소들 제거 (더 포괄적으로)
        const highlightElements = document.querySelectorAll('img[src="/images/icon/icon_place_red.svg"], .highlight-tag-image, [style*="bounce"]');
        // console.log("발견된 하이라이트 요소 개수:", highlightElements.length);
        highlightElements.forEach((element, index) => {
          // console.log(`하이라이트 요소 ${index + 1} 제거:`, element);
          if (element.parentElement) {
            element.parentElement.remove();
          } else {
            element.remove();
          }
        });
        
        // 4. 컨테이너 요소들도 제거
        const highlightContainers = document.querySelectorAll('.highlight-tag-container, [class*="highlight"]');
        // console.log("발견된 하이라이트 컨테이너 개수:", highlightContainers.length);
        highlightContainers.forEach((container, index) => {
          // console.log(`하이라이트 컨테이너 ${index + 1} 제거:`, container);
          container.remove();
        });
        
        // 5. 지도 컨테이너 내의 모든 하이라이트 관련 요소 제거
        const mapContainer = document.querySelector('.map, [data-map-container]');
        if (mapContainer) {
          const mapHighlightElements = mapContainer.querySelectorAll('img[src="/images/icon/icon_place_red.svg"], [style*="bounce"], [class*="highlight"]');
          // console.log("지도 컨테이너 내 하이라이트 요소 개수:", mapHighlightElements.length);
          mapHighlightElements.forEach((element, index) => {
            // console.log(`지도 컨테이너 하이라이트 요소 ${index + 1} 제거:`, element);
            if (element.parentElement) {
              element.parentElement.remove();
            } else {
              element.remove();
            }
          });
        }
        
        setHighlightTagId(null);
        // console.log("하이라이트 태그 제거 완료");
      } catch (error) {
        console.log("하이라이트 태그 제거 실패:", error.message);
      }
    }
  };

  // POI 탐색 함수
  const findTargetPOI = (targetLocation, mapData) => {
    if (!targetLocation || !mapData) return null;
    
    let pois = [];
    if (mapData.pois) {
      pois = mapData.pois;
    } else if (mapData.dataPoi && typeof mapData.dataPoi.getPois === "function") {
      pois = mapData.dataPoi.getPois();
    } else if (mapData.dataPoi && mapData.dataPoi.pois) {
      pois = mapData.dataPoi.pois;
    }

    // 디버깅: POI 데이터 확인 (필요시 주석 해제)
    // console.log("POI 데이터 로드 상태:", {
    //   targetLocation,
    //   mapDataKeys: Object.keys(mapData),
    //   poisLength: pois ? pois.length : 0,
    //   samplePOIs: pois ? pois.slice(0, 3).map(poi => ({
    //     id: poi.id,
    //     title: poi.title,
    //     name: poi.name,
    //     titleByLanguages: poi.titleByLanguages,
    //     metadatas: poi.metadatas
    //   })) : []
    // });

    // 매칭 점수와 함께 POI 후보들을 수집
    const candidates = pois.map(poi => {
      let poiNameText = null;
      
      // 1. titleByLanguages에서 이름 추출
      if (poi.titleByLanguages && Array.isArray(poi.titleByLanguages)) {
        // 현재 언어 우선 검색
        const currentLangTitle = poi.titleByLanguages.find(n => n.lang === lang);
        if (currentLangTitle && currentLangTitle.text) {
          poiNameText = currentLangTitle.text;
        } else {
          // 현재 언어가 없으면 한국어 검색
          const koTitle = poi.titleByLanguages.find(n => n.lang === "ko");
          if (koTitle && koTitle.text) {
            poiNameText = koTitle.text;
          } else if (poi.titleByLanguages[0] && poi.titleByLanguages[0].text) {
            poiNameText = poi.titleByLanguages[0].text;
          }
        }
      }
      
      // 2. name 배열에서 이름 추출
      if (!poiNameText && poi.name && Array.isArray(poi.name)) {
        const currentLangName = poi.name.find(n => n.lang === lang);
        if (currentLangName && currentLangName.text) {
          poiNameText = currentLangName.text;
        } else {
          const koName = poi.name.find(n => n.lang === "ko");
          if (koName && koName.text) {
            poiNameText = koName.text;
          } else if (poi.name[0] && poi.name[0].text) {
            poiNameText = poi.name[0].text;
          }
        }
      }
      
      // 3. metadatas 배열에서 "Name" 필드 추출 (새로 추가)
      if (!poiNameText && poi.metadatas && Array.isArray(poi.metadatas)) {
        const nameMetadata = poi.metadatas.find(meta => 
          meta.fieldKey === "Name" && meta.value && Array.isArray(meta.value)
        );
        if (nameMetadata) {
          // 현재 언어 우선 검색
          const currentLangValue = nameMetadata.value.find(v => v.lang === lang);
          if (currentLangValue && currentLangValue.value) {
            poiNameText = currentLangValue.value;
          } else {
            // 현재 언어가 없으면 한국어 검색
            const koValue = nameMetadata.value.find(v => v.lang === "ko");
            if (koValue && koValue.value) {
              poiNameText = koValue.value;
            } else if (nameMetadata.value[0] && nameMetadata.value[0].value) {
              poiNameText = nameMetadata.value[0].value;
            }
          }
        }
      }
      
      // 4. title 직접 값
      if (!poiNameText && poi.title) poiNameText = poi.title;
      
      if (!poiNameText) return null;
      
      const normalizeText = (text) => text.trim().toLowerCase().replace(/[^\w가-힣\s]/g, '').replace(/\s+/g, ' ').trim();
      const normalizeTextNoSpaces = (text) => text.trim().toLowerCase().replace(/[^\w가-힣]/g, ''); // 공백 완전 제거
      
      // 언어 감지 함수
      const isKorean = (text) => /[가-힣]/.test(text);
      const isEnglish = (text) => /[a-zA-Z]/.test(text) && !/[가-힣]/.test(text);
      
      const poiName = normalizeText(poiNameText);
      const targetName = normalizeText(targetLocation);
      const poiNameNoSpaces = normalizeTextNoSpaces(poiNameText);
      const targetNameNoSpaces = normalizeTextNoSpaces(targetLocation);
      
      // 디버깅 로그 (필요시 주석 해제)
      // console.log("POI 매칭 시도:", {
      //   original: { target: targetLocation, poi: poiNameText },
      //   normalized: { target: targetName, poi: poiName },
      //   noSpaces: { target: targetNameNoSpaces, poi: poiNameNoSpaces }
      // });
      
      let score = 0;
      let matchType = '';
      
      // 1. 완전 일치 (최고 점수)
      if (poiName === targetName) {
        score = 1000;
        matchType = '완전일치';
      }
      // 1-1. 공백 제거 버전 완전 일치 (높은 점수)
      else if (poiNameNoSpaces === targetNameNoSpaces && poiNameNoSpaces.length > 2) {
        score = 950;
        matchType = '공백제거완전일치';
      }
      // 2. 전체 문자열 포함 관계 (높은 점수)
      else if (poiName.includes(targetName)) {
        score = 500 + targetName.length; // 더 긴 검색어가 높은 점수
        matchType = 'POI포함검색어';
      }
      else if (targetName.includes(poiName)) {
        score = 400 + poiName.length; // 더 긴 POI명이 높은 점수
        matchType = '검색어포함POI';
      }
      // 2-1. 공백 제거 버전 포함 관계 (중간 점수)
      else if (poiNameNoSpaces.includes(targetNameNoSpaces) && targetNameNoSpaces.length > 2) {
        score = 350 + targetNameNoSpaces.length;
        matchType = '공백제거POI포함검색어';
      }
      else if (targetNameNoSpaces.includes(poiNameNoSpaces) && poiNameNoSpaces.length > 2) {
        score = 300 + poiNameNoSpaces.length;
        matchType = '공백제거검색어포함POI';
      }
      // 2-2. 부분 매칭 강화 (더 관대한 조건)
      else if (poiNameNoSpaces.length >= 3 && targetNameNoSpaces.length >= 3) {
        // POI명이 검색어에 포함되는 경우 (더 관대한 조건)
        if (targetNameNoSpaces.includes(poiNameNoSpaces)) {
          score = 250 + poiNameNoSpaces.length;
          matchType = '부분매칭검색어포함POI';
        }
        // 검색어가 POI명에 포함되는 경우 (더 관대한 조건)  
        else if (poiNameNoSpaces.includes(targetNameNoSpaces)) {
          score = 200 + targetNameNoSpaces.length;
          matchType = '부분매칭POI포함검색어';
        }
        // 공통 부분 문자열 매칭 (언어별 다른 기준)
        else {
          const targetIsKorean = isKorean(targetLocation);
          const poiIsKorean = isKorean(poiNameText);
          
          if (targetIsKorean || poiIsKorean) {
            // 한국어가 포함된 경우: 기존 로직 (최소 3글자)
            for (let i = Math.min(poiNameNoSpaces.length, targetNameNoSpaces.length); i >= 3; i--) {
              let found = false;
              for (let j = 0; j <= poiNameNoSpaces.length - i; j++) {
                const poiSubstr = poiNameNoSpaces.substring(j, j + i);
                if (targetNameNoSpaces.includes(poiSubstr)) {
                  score = 150 + i * 10;
                  matchType = '공통부분문자열';
                  found = true;
                  break;
                }
              }
              if (found) break;
            }
          } else {
            // 순수 영문인 경우: 단어 단위 매칭만 허용
            const poiWords = poiName.split(' ').filter(word => word.length >= 2);
            const targetWords = targetName.split(' ').filter(word => word.length >= 2);
            
            if (poiWords.length > 0 && targetWords.length > 0) {
              // 완전 단어 매칭만 허용
              const matchingWords = poiWords.filter(poiWord => 
                targetWords.some(targetWord => poiWord === targetWord)
              );
              
              if (matchingWords.length > 0) {
                // 매칭된 단어가 의미있는 길이인지 확인 (2글자 이상)
                const meaningfulMatches = matchingWords.filter(word => word.length >= 2);
                if (meaningfulMatches.length > 0) {
                  const wordScore = meaningfulMatches.reduce((sum, word) => sum + word.length, 0);
                  const matchRatio = meaningfulMatches.length / Math.max(poiWords.length, targetWords.length);
                  
                  // 더 엄격한 조건: 매칭 비율 30% 이상, 단어 점수 4 이상
                  if (matchRatio >= 0.3 && wordScore >= 4) {
                    score = 120 + wordScore + (matchRatio * 30);
                    matchType = '영문단어매칭';
                  }
                }
              }
            }
          }
        }
      }
      
      // 디버깅: 매칭 결과 로그 (필요시 주석 해제)
      // if (score > 0) {
      //   console.log("매칭 성공:", poiNameText, "점수:", score, "타입:", matchType);
      // }
      // 3. 단어 수준 매칭 (낮은 점수, 더 엄격한 조건)
      else {
        const targetIsKorean = isKorean(targetLocation);
        const poiIsKorean = isKorean(poiNameText);
        
        if (targetIsKorean || poiIsKorean) {
          // 한국어가 포함된 경우: 기존 로직 (3글자 이상)
          const poiWords = poiName.split(' ').filter(word => word.length > 2);
          const targetWords = targetName.split(' ').filter(word => word.length > 2);
          
          if (poiWords.length > 0 && targetWords.length > 0) {
            const matchingWords = poiWords.filter(poiWord => 
              targetWords.some(targetWord => poiWord === targetWord)
            );
            
            if (matchingWords.length > 0) {
              const wordScore = matchingWords.reduce((sum, word) => sum + word.length, 0);
              const matchRatio = matchingWords.length / Math.max(poiWords.length, targetWords.length);
              
              if (matchRatio >= 0.5 && wordScore >= 6) {
                score = 100 + wordScore + (matchRatio * 50);
                matchType = '단어매칭';
              }
            }
          }
        } else {
          // 순수 영문인 경우: 더 엄격한 단어 매칭
          const poiWords = poiName.split(' ').filter(word => word.length >= 3); // 최소 3글자
          const targetWords = targetName.split(' ').filter(word => word.length >= 3);
          
          if (poiWords.length > 0 && targetWords.length > 0) {
            const matchingWords = poiWords.filter(poiWord => 
              targetWords.some(targetWord => poiWord === targetWord)
            );
            
            if (matchingWords.length > 0) {
              const wordScore = matchingWords.reduce((sum, word) => sum + word.length, 0);
              const matchRatio = matchingWords.length / Math.max(poiWords.length, targetWords.length);
              
              // 영문은 더 엄격한 조건: 매칭 비율 60% 이상, 단어 점수 8 이상
              if (matchRatio >= 0.6 && wordScore >= 8) {
                score = 90 + wordScore + (matchRatio * 40);
                matchType = '영문단어매칭';
              }
            }
          }
        }
      }
      
      return score > 0 ? {
        poi,
        score,
        matchType,
        poiName: poiNameText,
        normalizedName: poiName
      } : null;
    }).filter(Boolean);
    
    // 점수 순으로 정렬하여 최고 점수 반환
    candidates.sort((a, b) => b.score - a.score);
    
    if (candidates.length > 0) {
      const bestMatch = candidates[0];
      console.log(`POI 매칭 결과: "${targetLocation}" -> "${bestMatch.poiName}" (점수: ${bestMatch.score}, 타입: ${bestMatch.matchType})`);
      
      // 디버깅을 위한 상위 3개 후보 출력
      if (candidates.length > 1) {
        console.log("상위 매칭 후보들:", candidates.slice(0, 3).map(c => 
          `${c.poiName} (${c.score}, ${c.matchType})`
        ));
      }
      
      return bestMatch.poi;
    }

    console.log(`POI 매칭 실패: "${targetLocation}" - 매칭되는 POI를 찾을 수 없음`);
    return null;
  };

  // POI 하이라이트 및 이동 함수
  const highlightAndMoveToPOI = async (dabeeoMap, poi) => {
    if (!poi || !poi.position || !dabeeoMap) return;
    
    try {
      // 1. 해당 층으로 이동 (여러 방법 시도)
      if (poi.floorId) {
        let floorChanged = false;
        
        // 방법 1: setActiveFloor 시도 (가장 안전한 방법)
        if (dabeeoMap.context && typeof dabeeoMap.context.setActiveFloor === "function") {
          try {
            dabeeoMap.context.setActiveFloor(poi.floorId);
            floorChanged = true;
            // console.log(`POI 층 변경 성공 (setActiveFloor): ${poi.floorId}`);
          } catch (e) {
            console.log("POI setActiveFloor 실패:", e.message);
          }
        }
        
        // 방법 2: changeFloor 시도 (container 문제가 있을 수 있음)
        if (!floorChanged && dabeeoMap.context && typeof dabeeoMap.context.changeFloor === "function") {
          try {
            // container 확인 후 changeFloor 호출
            if (dabeeoMap.context.container || document.querySelector(".map")) {
              await dabeeoMap.context.changeFloor(poi.floorId);
              floorChanged = true;
              // console.log(`POI 층 변경 성공 (changeFloor): ${poi.floorId}`);
            } else {
              // console.log("POI changeFloor 스킵 - container 없음");
            }
          } catch (e) {
            console.log("POI changeFloor 실패:", e.message);
          }
        }
        
        if (!floorChanged) {
          // console.log("POI 층 변경 실패, 현재 층에서 진행");
        } else {
          // 층 변경 후 충분한 대기 시간
          await new Promise(resolve => setTimeout(resolve, 800));
        }
      }
      
      // 2. 좌표로 이동 (안전한 방식 - transition false)
      if (dabeeoMap.control && typeof dabeeoMap.control.moveTo === "function") {
        try {
          await dabeeoMap.control.moveTo({
            position: { x: poi.position.x, y: poi.position.y },
            transition: false // 애니메이션 비활성화로 안정성 확보
          });
          // 이동 완료 후 잠시 대기
          await new Promise(resolve => setTimeout(resolve, 200));
        } catch (error) {
          console.log("POI 좌표 이동 실패:", error.message);
        }
      }
      
      // 3. 줌 변경 (20.5) - 안전한 방식 (transition false)
      if (dabeeoMap.control && typeof dabeeoMap.control.changeZoom === "function") {
        try {
          await dabeeoMap.control.changeZoom({ zoom: 20.5, transition: false });
          // 줌 변경 완료 후 잠시 대기
          await new Promise(resolve => setTimeout(resolve, 200));
        } catch (error) {
          console.log("POI 줌 변경 실패:", error.message);
        }
      }
      
      // 4. 하이라이트 (Tag API) - 마지막에 실행
      if (dabeeoMap.tag && typeof dabeeoMap.tag.setPOITag === "function") {
        try {
          // 기존 태그 제거 (더 강력한 제거)
          removeHighlightTag(dabeeoMap);
          
          // 추가 대기 시간으로 DOM 정리 완료 보장
          await new Promise(resolve => setTimeout(resolve, 200));
          
          // 제거 후 중복 체크
          const remainingElements = document.querySelectorAll('img[src="/images/icon/icon_place_red.svg"], [style*="bounce"]');
          if (remainingElements.length > 0) {
            // console.log("제거 후에도 남은 하이라이트 요소 발견:", remainingElements.length);
            remainingElements.forEach((element, index) => {
              // console.log(`강제 제거 ${index + 1}:`, element);
              if (element.parentElement) {
                element.parentElement.remove();
              } else {
                element.remove();
              }
            });
            await new Promise(resolve => setTimeout(resolve, 100));
          }
          
          const highlightTag = document.createElement('div');
          
          // SVG 이미지를 사용하는 img 요소 생성
          const imgElement = document.createElement('img');
          imgElement.src = '/images/icon/icon_place_red.svg';
          imgElement.style.width = '23px';
          imgElement.style.height = '28px';
          imgElement.style.pointerEvents = 'none';
          imgElement.style.zIndex = '1000';
          imgElement.style.marginTop = '-46px';
          
          // 위아래 애니메이션 추가
          imgElement.style.animation = 'bounce 0.8s ease-in-out infinite';
          imgElement.style.transformOrigin = 'center bottom';
          
          // CSS 애니메이션 키프레임 추가
          if (!document.getElementById('bounce-animation')) {
            const style = document.createElement('style');
            style.id = 'bounce-animation';
            style.textContent = `
              @keyframes bounce {
                0%, 100% {
                  transform: translateY(0px);
                }
                50% {
                  transform: translateY(-6px);
                }
              }
            `;
            document.head.appendChild(style);
          }
          
          // img 요소를 highlightTag에 추가
          highlightTag.appendChild(imgElement);
          
          // 고유한 클래스 추가로 식별 가능하게 만들기
          highlightTag.className = 'highlight-tag-container';
          imgElement.className = 'highlight-tag-image';
          
          const tagResult = dabeeoMap.tag.setPOITag({
            parentId: poi.id,
            pos: 'CENTER',
            tag: highlightTag
          });
          if (tagResult && tagResult.id) setHighlightTagId(tagResult.id);
          
          // 태그 생성 후 중복 체크 및 정리
          await new Promise(resolve => setTimeout(resolve, 100));
          const allHighlightElements = document.querySelectorAll('img[src="/images/icon/icon_place_red.svg"], [style*="bounce"]');
          // console.log("태그 생성 후 전체 하이라이트 요소 개수:", allHighlightElements.length);
          
          if (allHighlightElements.length > 1) {
            // console.log("중복 하이라이트 요소 발견, 첫 번째만 남기고 제거");
            // 첫 번째 요소만 남기고 나머지 제거
            for (let i = 1; i < allHighlightElements.length; i++) {
              const element = allHighlightElements[i];
              // console.log(`중복 요소 제거 ${i}:`, element);
              if (element.parentElement) {
                element.parentElement.remove();
              } else {
                element.remove();
              }
            }
          }
        } catch (error) {
          console.log("POI 하이라이트 태그 설정 실패:", error.message);
        }
      }
    } catch (error) {
      console.log("POI 하이라이트 및 이동 실패:", error.message);
    }
  };

  // 지도 중앙 이동 및 줌 19 설정 함수
  const centerMapAndZoom19 = async (dabeeoMap) => {
    if (!dabeeoMap) return;
    
    try {
      // 카메라 조작 전 잠시 대기
      await new Promise(resolve => setTimeout(resolve, 100));
      
      if (dabeeoMap.control && typeof dabeeoMap.control.set === "function") {
        await dabeeoMap.control.set({
          zoom: 19,
          transition: false // 애니메이션 비활성화로 안정성 확보
        });
        // 줌 설정 완료 후 잠시 대기
        await new Promise(resolve => setTimeout(resolve, 200));
        // console.log("지도 중앙 이동 및 줌 19 설정 완료");
      }
    } catch (error) {
      console.log("지도 중앙 이동 및 줌 19 설정 실패:", error.message);
    }
  };

  // 층의 실제 센터 좌표로 이동하는 함수  
  const moveToFloorCenter = async (dabeeoMap, floorId, mapData) => {
    try {
      // console.log(`층 ${floorId} 센터 맞춤 시작`);

      // 충분한 대기 시간 (층 변경 후)
      await new Promise(resolve => setTimeout(resolve, 500));

      // 1단계: 다양한 방법으로 센터 좌표 시도
      let centerPosition = null;
      let zoomLevel = 19;
      
      try {
        // 방법 1: 층별 POI 분석을 통한 센터 계산
        if (mapData && floorId) {
          let pois = [];
          if (mapData.pois) {
            pois = mapData.pois.filter(poi => poi.floorId === floorId);
          } else if (mapData.dataPoi && typeof mapData.dataPoi.getPois === "function") {
            pois = mapData.dataPoi.getPois().filter(poi => poi.floorId === floorId);
          }
          
          if (pois && pois.length > 0) {
            // POI들의 평균 위치로 센터 계산
            const sumX = pois.reduce((sum, poi) => sum + (poi.position ? poi.position.x : 0), 0);
            const sumY = pois.reduce((sum, poi) => sum + (poi.position ? poi.position.y : 0), 0);
            const avgX = sumX / pois.length;
            const avgY = sumY / pois.length;
            
            if (avgX !== 0 || avgY !== 0) {
              centerPosition = { x: avgX, y: avgY };
              // console.log(`POI 기반 센터 계산: ${avgX}, ${avgY} (${pois.length}개 POI)`);
            }
          }
        }

        // 방법 2: 층 데이터에서 직접 센터 정보 확인
        if (!centerPosition && mapData && mapData.floors) {
          const floorData = mapData.floors.find(f => f.id === floorId);
          if (floorData && floorData.center) {
            centerPosition = { x: floorData.center.x, y: floorData.center.y };
            console.log(`층 데이터 기반 센터: ${centerPosition.x}, ${centerPosition.y}`);
          } else if (floorData && floorData.bounds) {
            const bounds = floorData.bounds;
            centerPosition = {
              x: (bounds.minX + bounds.maxX) / 2,
              y: (bounds.minY + bounds.maxY) / 2
            };
            console.log(`층 bounds 기반 센터: ${centerPosition.x}, ${centerPosition.y}`);
          }
        }

        // 방법 3: API 기반 센터 계산
        if (!centerPosition) {
          // 줌을 15로 설정하고 fitBounds 실행
          if (dabeeoMap.control && typeof dabeeoMap.control.set === "function") {
            await dabeeoMap.control.set({
              zoom: 15,
              transition: false
            });
            await new Promise(resolve => setTimeout(resolve, 300));
          }

          // fitBounds로 최적 뷰 설정
          if (dabeeoMap.control && typeof dabeeoMap.control.fitBounds === "function") {
            try {
              await dabeeoMap.control.fitBounds();
              console.log("fitBounds 실행 완료");
              await new Promise(resolve => setTimeout(resolve, 400));
            } catch (e) {
              console.log("fitBounds 실패:", e.message);
            }
          }

          // 현재 뷰의 센터 가져오기
          if (dabeeoMap.control && typeof dabeeoMap.control.getCurrentCameraInfo === "function") {
            const cameraInfo = dabeeoMap.control.getCurrentCameraInfo();
            if (cameraInfo && cameraInfo.center) {
              centerPosition = {
                x: cameraInfo.center.x,
                y: cameraInfo.center.y
              };
              console.log(`API 기반 센터: ${centerPosition.x}, ${centerPosition.y}`);
            }
          }

          // bounds 정보도 확인
          if (dabeeoMap.control && typeof dabeeoMap.control.getCurrentBounds === "function") {
            const bounds = dabeeoMap.control.getCurrentBounds();
            if (bounds && bounds.minX !== undefined && bounds.maxX !== undefined && 
                bounds.minY !== undefined && bounds.maxY !== undefined) {
              const boundsCenter = {
                x: (bounds.minX + bounds.maxX) / 2,
                y: (bounds.minY + bounds.maxY) / 2
              };
              console.log(`현재 bounds 센터: ${boundsCenter.x}, ${boundsCenter.y}`);
              
              // 기존 centerPosition이 없거나 0,0이면 bounds 센터 사용
              if (!centerPosition || (centerPosition.x === 0 && centerPosition.y === 0)) {
                if (boundsCenter.x !== 0 || boundsCenter.y !== 0) {
                  centerPosition = boundsCenter;
                  console.log("bounds 센터로 업데이트됨");
                }
              }
            }
          }
        }

      } catch (e) {
        console.log("센터 좌표 계산 실패:", e.message);
      }

      // 2단계: 계산된 센터로 이동 및 줌 설정
      try {
        if (centerPosition && (centerPosition.x !== 0 || centerPosition.y !== 0)) {
          // 센터로 이동
          if (dabeeoMap.control && typeof dabeeoMap.control.moveTo === "function") {
            await dabeeoMap.control.moveTo({
              position: centerPosition,
              transition: true
            });
            // console.log(`센터로 이동: ${centerPosition.x}, ${centerPosition.y}`);
            await new Promise(resolve => setTimeout(resolve, 300));
          }
        }

        // 줌을 19로 설정
        if (dabeeoMap.control && typeof dabeeoMap.control.changeZoom === "function") {
          await dabeeoMap.control.changeZoom({ zoom: zoomLevel, transition: true });
          // console.log(`최종 줌 ${zoomLevel} 설정 완료`);
        }

      } catch (e) {
        console.log("센터 이동 및 줌 설정 실패:", e.message);
      }

      const finalPosition = centerPosition || { x: 0, y: 0 };
      // console.log(`층 ${floorId} 센터 맞춤 완료 - 최종 위치: ${finalPosition.x}, ${finalPosition.y}`);

    } catch (error) {
      console.log("센터 이동 실패:", error.message);
    }
  };

  // POI 기반 지도 설정 함수
  const setupMapWithPOI = async (dabeeoMap, floors, matchedFloorId = null) => {
    // 허용된 층들만 필터링하고 순서 지정
    const floorOrder = [
      { original: 'B2F', display: lang === 'ko' ? '지하 2층' : 'B2F' },
      { original: 'B1F', display: lang === 'ko' ? '지하 1층' : 'B1F' },
      { original: '1F', display: lang === 'ko' ? '1층' : '1F' },
      { original: '2F', display: lang === 'ko' ? '2층' : '2F' }
    ];

    const filteredFloors = floors ? floorOrder.map(floorInfo => {
      return floors.find(floor => {
        const koName = floor.name.find((n) => n.lang === lang || "ko");
        return koName && koName.text === floorInfo.original;
      });
    }).filter(Boolean) : [];

    // floorList에 맞게 탭 활성화 함수 (현재 viewer 층 상태를 유지)
    const activateCurrentFloorTab = () => {
      // 현재 viewer에서 활성화된 층 확인 (매칭된 층 ID 최우선)
      let currentActiveFloorId = null;
      
      // 1. 매칭된 층 ID가 있으면 최우선 사용
      if (matchedFloorId) {
        currentActiveFloorId = matchedFloorId;
        console.log("탭 활성화: 매칭된 층 ID 사용:", matchedFloorId);
      }
      
      // 2. dabeeoMap context에서 현재 층 확인
      if (!currentActiveFloorId && dabeeoMap && dabeeoMap.context && typeof dabeeoMap.context.getCurrentFloor === "function") {
        try {
          currentActiveFloorId = dabeeoMap.context.getCurrentFloor();
        } catch (e) {
          console.log("getCurrentFloor 호출 실패:", e.message);
        }
      }
      
      // 3. currentFloor state 확인
      if (!currentActiveFloorId && currentFloor) {
        currentActiveFloorId = currentFloor;
      }
      
      // 4. 현재 활성화된 탭에서 확인
      if (!currentActiveFloorId) {
        const floorList = document.getElementById("floorList");
        if (floorList) {
          const activeTab = floorList.querySelector(`.${styles.floorItemActive}`);
          if (activeTab) {
            currentActiveFloorId = activeTab.getAttribute('data-floor-id');
          }
        }
      }
      
      // 5. 모든 방법이 실패하면 1층으로 fallback
      if (!currentActiveFloorId) {
        const oneFloor = filteredFloors.find(floor => {
          const koName = floor.name.find((n) => n.lang === lang || "ko");
          return koName && koName.text === '1F';
        });
        currentActiveFloorId = oneFloor ? oneFloor.id : (filteredFloors.length > 0 ? filteredFloors[0].id : null);
      }
      
      // 현재 층으로 탭 UI 업데이트 (층 변경은 하지 않음)
      if (currentActiveFloorId) {
        setCurrentFloor(currentActiveFloorId);
        
        setTimeout(() => {
          const floorList = document.getElementById("floorList");
          if (floorList) {
            const allFloorItems = floorList.querySelectorAll(`.${styles.floorItem}`);
            let tabActivated = false;
            
            allFloorItems.forEach(floorItem => {
              floorItem.classList.remove(styles.floorItemActive);
              if (floorItem.getAttribute('data-floor-id') === currentActiveFloorId) {
                floorItem.classList.add(styles.floorItemActive);
                tabActivated = true;
              }
            });
            
            // 탭 활성화 실패 시 1층으로 fallback
            if (!tabActivated) {
              console.log("activateCurrentFloorTab: 탭 활성화 실패 - 1층으로 fallback");
              
              const oneFloorForFallback = filteredFloors.find(floor => {
                const koName = floor.name.find((n) => n.lang === "ko");
                return koName && koName.text === '1F';
              });
              
              const fallbackFloorId = oneFloorForFallback ? oneFloorForFallback.id : 
                                     (filteredFloors.length > 0 ? filteredFloors[0].id : null);
              
              if (fallbackFloorId) {
                allFloorItems.forEach(floorItem => {
                  floorItem.classList.remove(styles.floorItemActive);
                  if (floorItem.getAttribute('data-floor-id') === fallbackFloorId) {
                    floorItem.classList.add(styles.floorItemActive);
                  }
                });
                setCurrentFloor(fallbackFloorId);
                console.log("activateCurrentFloorTab: 1층으로 자동 fallback 완료:", fallbackFloorId);
              }
            }
          }
        }, 100);
      }
    };

    if (!targetLocation) {
      // targetLocation이 없으면 1층, 줌 19, 하이라이트 없음
      const oneFloor = filteredFloors.find(floor => {
        const koName = floor.name.find((n) => n.lang === lang || "ko");
        return koName && koName.text === '1F';
      });
      
      const defaultFloor = oneFloor || (filteredFloors.length > 0 ? filteredFloors[0] : null);
      
      if (defaultFloor) {
        await dabeeoMap.context.changeFloor(defaultFloor.id);
        await centerMapAndZoom19(dabeeoMap);
        await moveToFloorCenter(dabeeoMap, defaultFloor.id, mapData);
        removeHighlightTag(dabeeoMap);
        activateCurrentFloorTab(); // 현재 층 탭 활성화
      }
      return;
    }

    const matchedPOI = findTargetPOI(targetLocation, mapData);
    console.log("POI 탐색 결과:", targetLocation, "->", matchedPOI);
    
    setTargetPOI(matchedPOI);
    
    if (matchedPOI && matchedPOI.position) {
      // 매칭되는 POI가 있으면: 해당 좌표 이동, 줌 20.5, 하이라이트 활성화
      setOriginalTargetFloorId(matchedPOI.floorId); // 원래 타겟 층 저장
      await highlightAndMoveToPOI(dabeeoMap, matchedPOI);
    } else {
      // 매칭되는 POI가 없으면: 현재 층 유지, 줌 19, 하이라이트 없음
      console.log("매칭되는 POI가 없음 - 현재 층 유지");
      
      // 현재 활성화된 층 확인 (매칭된 층 ID 최우선)
      let currentActiveFloorId = null;
      
      // 1. 매칭된 층 ID가 있으면 최우선 사용
      if (matchedFloorId) {
        currentActiveFloorId = matchedFloorId;
        console.log("매칭된 층 ID 사용:", matchedFloorId);
      }
      
      // 2. dabeeoMap context에서 현재 층 확인
      if (!currentActiveFloorId && dabeeoMap && dabeeoMap.context && typeof dabeeoMap.context.getCurrentFloor === "function") {
        try {
          currentActiveFloorId = dabeeoMap.context.getCurrentFloor();
        } catch (e) {
          console.log("getCurrentFloor 호출 실패:", e.message);
        }
      }
      
      // 3. currentFloor state 확인
      if (!currentActiveFloorId && currentFloor) {
        currentActiveFloorId = currentFloor;
      }
      
      // 4. 현재 활성화된 탭에서 확인
      if (!currentActiveFloorId) {
        const floorList = document.getElementById("floorList");
        if (floorList) {
          const activeTab = floorList.querySelector(`.${styles.floorItemActive}`);
          if (activeTab) {
            currentActiveFloorId = activeTab.getAttribute('data-floor-id');
          }
        }
      }
      
      // 5. 모든 방법이 실패하면 1층으로 fallback
      if (!currentActiveFloorId) {
        const oneFloor = filteredFloors.find(floor => {
          const koName = floor.name.find((n) => n.lang === lang || "ko");
          return koName && koName.text === '1F';
        });
        currentActiveFloorId = oneFloor ? oneFloor.id : (filteredFloors.length > 0 ? filteredFloors[0].id : null);
      }
      
      // 확인된 층이 있으면 해당 층으로 처리, 없으면 1층으로 이동
      if (currentActiveFloorId) {
        // 현재 층 정보 찾기
        const targetFloor = filteredFloors.find(floor => floor.id === currentActiveFloorId) || 
                           (filteredFloors.length > 0 ? filteredFloors[0] : null);
        
        if (targetFloor) {
          // 층이 이미 활성화되어 있으면 층 변경 없이 줌과 센터만 조정
          const needFloorChange = dabeeoMap.context && 
            (typeof dabeeoMap.context.getCurrentFloor !== "function" || 
             dabeeoMap.context.getCurrentFloor() !== targetFloor.id);
          
          if (needFloorChange) {
            // 안전한 층 변경
            let floorChanged = false;
            if (dabeeoMap.context && typeof dabeeoMap.context.setActiveFloor === "function") {
              try {
                dabeeoMap.context.setActiveFloor(targetFloor.id);
                floorChanged = true;
              } catch (e) {
                console.log("setActiveFloor 실패:", e.message);
              }
            }
            
            if (!floorChanged && dabeeoMap.context && typeof dabeeoMap.context.changeFloor === "function") {
              try {
                if (dabeeoMap.context.container || document.querySelector(".map")) {
                  await dabeeoMap.context.changeFloor(targetFloor.id);
                  floorChanged = true;
                }
              } catch (e) {
                console.log("changeFloor 실패:", e.message);
              }
            }
            
            if (floorChanged) {
              await new Promise(resolve => setTimeout(resolve, 300));
            }
          }
          
          await centerMapAndZoom19(dabeeoMap);
          await moveToFloorCenter(dabeeoMap, targetFloor.id, mapData);
          removeHighlightTag(dabeeoMap);
          activateCurrentFloorTab(); // 현재 층 탭 활성화
        }
      }
    }
  };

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

      // 지도 초기화 (한 번만 실행)
      if (!isInitialized) {
        await initializeMap(dabeeoMap);
        setIsInitialized(true);
      }

      // 지도 로드 완료 표시
      setIsMapLoaded(true);

      // 지도 데이터로부터 층별 정보를 가져옵니다
      let floors = null;

      if (mapData.floors && mapData.floors.length > 0) {
        floors = mapData.floors;
      } else if (mapData.dataFloor && typeof mapData.dataFloor.getFloors === "function") {
        floors = mapData.dataFloor.getFloors();
      } else if (mapData.dataFloor && mapData.dataFloor.floors) {
        floors = mapData.dataFloor.floors;
      }

      // 지도 클릭 이벤트 처리 함수
      const handleMapClick = (event) => {
        // event 객체에서 클릭 위치와 관련 정보 추출
        const clickInfo = {
          x: event.x || event.clientX || 0,
          y: event.y || event.clientY || 0,
          worldX: event.worldX || event.x || 0,
          worldY: event.worldY || event.y || 0,
          floor: event.floor || (dabeeoMap.context.getCurrentFloor ? dabeeoMap.context.getCurrentFloor() : null),
          timestamp: new Date().toLocaleString()
        };

        // 현재 층 정보 가져오기
        let currentFloor = null;
        if (floors && floors.length > 0) {
          currentFloor = floors.find(f => f.id === clickInfo.floor) || floors[0];
        }

        // 모달에 표시할 정보 설정
        const modalData = {
          floorInfo: currentFloor ? {
            id: currentFloor.id,
            name: currentFloor.name.find(n => n.lang === lang || "ko")?.text || currentFloor.name[0]?.text || "알 수 없음",
            level: currentFloor.level || "정보 없음"
          } : {
            id: "알 수 없음",
            name: "알 수 없음",
            level: "정보 없음"
          },
          positionInfo: {
            screenX: clickInfo.x,
            screenY: clickInfo.y,
            worldX: clickInfo.worldX,
            worldY: clickInfo.worldY,
            timestamp: clickInfo.timestamp
          }
        };

        // 사용자 정의 onMapClick 콜백 호출
        if (onMapClick) {
          onMapClick(modalData);
        }

        // showLocationInfo가 true인 경우에만 모달 표시
        if (showLocationInfo) {
          setModalInfo(modalData);
          setShowModal(true);
        }
      };

      // 지도 객체에 클릭 이벤트 리스너 추가
      if (dabeeoMap && dabeeoMap.context) {
        try {
          if (typeof dabeeoMap.context.on === "function") {
            dabeeoMap.context.on("click", handleMapClick);
          }
        } catch (error) {
          console.error("클릭 이벤트 리스너 등록 중 오류:", error);
        }
      }

      // 층별 정보가 없거나 enableFloorSwitcher가 false인 경우 플로어 리스트를 숨깁니다.
      if (!floors || floors.length === 0 || !enableFloorSwitcher) {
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

        // 현재 활성화된 층 설정 (매칭된 층 ID 우선, 그 다음 현재 층, 마지막으로 1층)
        const oneFloor = floors.find(floor => {
          const koName = floor.name.find((n) => n.lang === lang || "ko");
          return koName && koName.text === '1F';
        });
        
        const currentActiveFloor = matchedFloorId || 
          (dabeeoMap.context.getCurrentFloor ? dabeeoMap.context.getCurrentFloor() : null) || 
          oneFloor?.id ||
          floors[0]?.id;
        
        // 현재 층이 설정되지 않은 경우 강제로 1층 설정
        const finalActiveFloor = currentActiveFloor || oneFloor?.id || floors[0]?.id;
        setCurrentFloor(finalActiveFloor);
        
        // console.log("초기 활성화 층 설정:", finalActiveFloor);

        // 표시할 층들을 필터링하고 순서 지정 (지하 2층, 지하 1층, 1층, 2층 순)
        const floorOrder = [
          { original: 'B2F', display: lang === 'ko' ? '지하 2층' : 'B2F' },
          { original: 'B1F', display: lang === 'ko' ? '지하 1층' : 'B1F' },
          { original: '1F', display: lang === 'ko' ? '1층' : '1F' },
          { original: '2F', display: lang === 'ko' ? '2층' : '2F' }
        ];

        // 순서대로 층을 정렬
        const filteredFloors = floorOrder.map(floorInfo => {
          return floors.find(floor => {
            const koName = floor.name.find((n) => n.lang === lang || "ko");
            return koName && koName.text === floorInfo.original;
          });
        }).filter(Boolean).map((floor, index) => {
          // 표시용 텍스트 추가
          return {
            ...floor,
            displayName: floorOrder[index] ? floorOrder[index].display : floor.name.find((n) => n.lang === lang || "ko")?.text
          };
        });

        // 각 층에 대한 UI 요소를 생성합니다.
        filteredFloors.forEach((floor) => {
          // 반복문 실행 중 언마운트가 발생하면 작업을 중단합니다.
          if (isCancelled) return;

          // 층 이름을 표시할 div 요소를 생성합니다.
          const item = document.createElement("div");
          item.classList.add(styles.floorItem); // CSS 모듈의 스타일을 적용합니다.
          item.setAttribute('data-floor-id', floor.id); // 층 ID를 데이터 속성으로 저장
          
          // 현재 활성화된 층인지 확인하여 활성화 클래스 추가
          if (floor.id === finalActiveFloor) {
            item.classList.add(styles.floorItemActive);
          }
          
          // 표시용 텍스트 사용 (displayName이 있으면 사용, 없으면 기존 로직)
          item.innerText = floor.displayName || floor.name.find((n) => n.lang === lang || "ko")?.text || "알 수 없음";

        // 각 층 아이템에 클릭 이벤트를 추가합니다.
        item.addEventListener("click", async () => {
          setLoading(true);
          
          try {
            // 층 변경 (여러 방법 시도)
            let floorChanged = false;
            
            // 방법 1: setActiveFloor 시도 (가장 안전한 방법)
            if (dabeeoMap.context && typeof dabeeoMap.context.setActiveFloor === "function") {
              try {
                dabeeoMap.context.setActiveFloor(floor.id);
                floorChanged = true;
                console.log(`setActiveFloor로 층 변경 성공: ${floor.id}`);
              } catch (e) {
                console.log("setActiveFloor 실패:", e.message);
              }
            }
            
            // 방법 2: changeFloor 시도 (container 문제가 있을 수 있음)
            if (!floorChanged && dabeeoMap.context && typeof dabeeoMap.context.changeFloor === "function") {
              try {
                // container 확인 후 changeFloor 호출
                if (dabeeoMap.context.container || document.querySelector(".map")) {
                  await dabeeoMap.context.changeFloor(floor.id);
                  floorChanged = true;
                  // console.log(`changeFloor로 층 변경 성공: ${floor.id}`);
                } else {
                  console.log("changeFloor 스킵 - container 없음");
                }
              } catch (e) {
                console.log("changeFloor 실패:", e.message);
              }
            }
            
            if (!floorChanged) {
              console.log("모든 층 변경 방법 실패, 화면 조정만 진행");
            } else {
              // 층 변경 후 충분한 대기 시간
              await new Promise(resolve => setTimeout(resolve, 500));
            }
            
            // 원래 타겟 층으로 돌아간 경우 하이라이트 복원
            if (floor.id === originalTargetFloorId && targetPOI && targetPOI.position) {
              // console.log("원래 타겟 층으로 복귀 - 하이라이트 복원");
              try {
                await highlightAndMoveToPOI(dabeeoMap, targetPOI);
              } catch (error) {
                console.log("하이라이트 복원 실패:", error.message);
              }
            } else {
              // 다른 층으로 이동 시: 줌 19, 센터 이동, 하이라이트 제거
              try {
                await centerMapAndZoom19(dabeeoMap);
                await new Promise(resolve => setTimeout(resolve, 200));
                await moveToFloorCenter(dabeeoMap, floor.id, mapData);
                removeHighlightTag(dabeeoMap);
              } catch (error) {
                console.log("층 이동 후 카메라 조정 실패:", error.message);
              }
            }
            
            // 탭 활성화 상태 업데이트
            const allFloorItems = floorList.querySelectorAll(`.${styles.floorItem}`);
            allFloorItems.forEach(floorItem => {
              floorItem.classList.remove(styles.floorItemActive);
            });
            item.classList.add(styles.floorItemActive);
            setCurrentFloor(floor.id);
            
          } catch (error) {
            console.log("층 이동 중 오류:", error.message);
          } finally {
            setLoading(false);
          }
        });

        // 생성된 층 아이템을 층 목록에 추가합니다.
        floorList.appendChild(item);
      });

      // 탭 활성화 상태를 업데이트하는 함수
      const updateActiveTab = (activeFloorId) => {
        const allFloorItems = floorList.querySelectorAll(`.${styles.floorItem}`);
        let foundAndActivated = false;
        
        allFloorItems.forEach(floorItem => {
          floorItem.classList.remove(styles.floorItemActive);
          if (floorItem.getAttribute('data-floor-id') === activeFloorId) {
            floorItem.classList.add(styles.floorItemActive);
            foundAndActivated = true;
          }
        });
        
        if (!foundAndActivated) {
          console.log("탭 활성화 실패 - 해당 층 ID를 가진 탭을 찾을 수 없음:", activeFloorId);
          
          // 1층으로 자동 fallback
          const oneFloorForFallback = floors.find(floor => {
            const koName = floor.name.find((n) => n.lang === "ko");
            return koName && koName.text === '1F';
          });
          
          const fallbackFloorId = oneFloorForFallback ? oneFloorForFallback.id : 
                                 (floors && floors.length > 0 ? floors[0].id : null);
          
          if (fallbackFloorId && fallbackFloorId !== activeFloorId) {
            console.log("1층으로 자동 fallback:", fallbackFloorId);
            
            // 1층 탭 활성화
            allFloorItems.forEach(floorItem => {
              floorItem.classList.remove(styles.floorItemActive);
              if (floorItem.getAttribute('data-floor-id') === fallbackFloorId) {
                floorItem.classList.add(styles.floorItemActive);
                foundAndActivated = true;
              }
            });
            
            setCurrentFloor(fallbackFloorId);
            
            // 지도도 1층으로 변경
            if (dabeeoMap && dabeeoMap.context) {
              try {
                if (typeof dabeeoMap.context.setActiveFloor === "function") {
                  dabeeoMap.context.setActiveFloor(fallbackFloorId);
                } else if (typeof dabeeoMap.context.changeFloor === "function") {
                  dabeeoMap.context.changeFloor(fallbackFloorId);
                }
              } catch (error) {
                console.log("1층으로 지도 변경 실패:", error.message);
              }
            }
          }
        } else {
          setCurrentFloor(activeFloorId);
        }
      };

      // 지도 로드 완료 후 현재 층 확인 및 탭 활성화
      setTimeout(() => {
        // 매칭된 층 ID가 있으면 우선 사용, 없으면 지도에서 현재 층 확인, 그것도 없으면 1층
        const oneFloorForTab = floors.find(floor => {
          const koName = floor.name.find((n) => n.lang === lang || "ko");
          return koName && koName.text === '1F';
        });
        
        const targetFloorForTab = matchedFloorId || 
          (dabeeoMap.context.getCurrentFloor ? dabeeoMap.context.getCurrentFloor() : null) || 
          currentActiveFloor ||
          oneFloorForTab?.id ||
          (floors && floors.length > 0 ? floors[0].id : null);
        
        if (targetFloorForTab) {
          updateActiveTab(targetFloorForTab);
        } else if (floors && floors.length > 0) {
          // 모든 조건이 실패하면 강제로 1층 활성화
          const fallbackFloor = oneFloorForTab?.id || floors[0].id;
          console.log("모든 층 매칭 실패 - 강제로 1층 활성화");
          updateActiveTab(fallbackFloor);
        }
      }, 1000);
      
      // 매칭된 층이 있는 경우 추가 확인을 위한 재시도
      if (matchedFloorId) {
        setTimeout(() => {
          updateActiveTab(matchedFloorId);
        }, 2000);
      } else {
        // 매칭된 층이 없는 경우 현재 활성화된 층으로 유지
        setTimeout(() => {
          if (floors && floors.length > 0) {
            // 현재 활성화된 층 확인
            let currentActiveFloorId = null;
            
            // 1. dabeeoMap context에서 현재 층 확인
            if (dabeeoMap && dabeeoMap.context && typeof dabeeoMap.context.getCurrentFloor === "function") {
              try {
                currentActiveFloorId = dabeeoMap.context.getCurrentFloor();
              } catch (e) {
                console.log("getCurrentFloor 호출 실패:", e.message);
              }
            }
            
            // 2. 현재 활성화된 탭에서 확인
            if (!currentActiveFloorId) {
              const floorList = document.getElementById("floorList");
              if (floorList) {
                const activeTab = floorList.querySelector(`.${styles.floorItemActive}`);
                if (activeTab) {
                  currentActiveFloorId = activeTab.getAttribute('data-floor-id');
                }
              }
            }
            
            // 3. 현재 층이 확인되지 않으면 1층으로 fallback
            if (!currentActiveFloorId) {
              const oneFloorForRetry = floors.find(floor => {
                const koName = floor.name.find((n) => n.lang === lang || "ko");
                return koName && koName.text === '1F';
              });
              currentActiveFloorId = oneFloorForRetry?.id || floors[0].id;
              console.log("매칭된 층 없음 - 1층으로 fallback");
            } else {
              console.log("매칭된 층 없음 - 현재 층 유지:", currentActiveFloorId);
            }
            
            updateActiveTab(currentActiveFloorId);
          }
        }, 2000);
      }

      // 층 변경 이벤트 리스너 추가
      if (dabeeoMap && dabeeoMap.context && typeof dabeeoMap.context.on === "function") {
        try {
          dabeeoMap.context.on("floor-changed", (event) => {
            const newFloorId = event.floor || event.floorId;
            if (newFloorId) {
              updateActiveTab(newFloorId);
            }
          });
          
          // 다른 가능한 이벤트 이름들 시도
          dabeeoMap.context.on("floorChanged", (event) => {
            const newFloorId = event.floor || event.floorId;
            if (newFloorId) {
              updateActiveTab(newFloorId);
            }
          });
          
          dabeeoMap.context.on("changeFloor", (event) => {
            const newFloorId = event.floor || event.floorId;
            if (newFloorId) {
              updateActiveTab(newFloorId);
            }
          });
          
        } catch (error) {
          // 층 변경 이벤트 리스너 등록 실패는 무시
        }
      }

      // POI 기반 지도 설정 (최초 로드 시에만 실행)
      await setupMapWithPOI(dabeeoMap, floors, matchedFloorId);
    };

    // 컴포넌트가 마운트되거나 의존성이 변경되었을 때 지도 로드 함수를 실행합니다.
    loadMap();

    // useEffect의 정리(cleanup) 함수입니다. 컴포넌트가 언마운트되거나,
    // 의존성 변경으로 인해 이펙트가 다시 실행되기 직전에 호출됩니다.
    return () => {
      // 비동기 작업 중단 신호를 보내기 위해 플래그를 true로 설정합니다.
      isCancelled = true;
      
      // 하이라이트 태그 정리
      // console.log("컴포넌트 언마운트 - 하이라이트 태그 정리");
      const allHighlightElements = document.querySelectorAll('img[src="/images/icon/icon_place_red.svg"], [style*="bounce"], [class*="highlight"]');
      allHighlightElements.forEach((element, index) => {
        // console.log(`언마운트 시 하이라이트 요소 제거 ${index + 1}:`, element);
        if (element.parentElement) {
          element.parentElement.remove();
        } else {
          element.remove();
        }
      });
      
      // 부모로부터 받은 removeMap 함수를 호출하여 지도 관련 리소스를 정리합니다.
      removeMap();
    };
  }, [addMap, removeMap, map, mapData, setLoading, targetLocation, matchedFloorId, isInitialized]); // 의존성 배열

  // 별도 useEffect: 지도가 로드된 후 targetLocation 변경 시 POI 재탐색
  useEffect(() => {
    if (isMapLoaded && map && targetLocation) {
      console.log("targetLocation 변경됨 - POI 재탐색:", targetLocation);
      
      // 지도 데이터로부터 층별 정보를 가져옵니다
      let floors = null;
      if (mapData.floors && mapData.floors.length > 0) {
        floors = mapData.floors;
      } else if (mapData.dataFloor && typeof mapData.dataFloor.getFloors === "function") {
        floors = mapData.dataFloor.getFloors();
      } else if (mapData.dataFloor && mapData.dataFloor.floors) {
        floors = mapData.dataFloor.floors;
      }
      
      setupMapWithPOI(map, floors, matchedFloorId);
    }
  }, [targetLocation, isMapLoaded, map, mapData, matchedFloorId]);

  return (
    <div className={styles.map} id="viewer">
      {/* 층 목록이 동적으로 채워질 컨테이너 */}
      <div className={styles.floorList} id="floorList" />
      
      {/* 클릭 정보 모달 */}
      {showModal && modalInfo && (
        <div className={styles.modal} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>클릭 위치 정보</h3>
              <button className={styles.closeButton} onClick={closeModal}>×</button>
            </div>
            <div className={styles.modalBody}>
              {modalInfo.floorInfo && (
                <div className={styles.infoSection}>
                  <h4>층 정보</h4>
                  <p><strong>층 이름:</strong> {modalInfo.floorInfo.name}</p>
                  <p><strong>층 ID:</strong> {modalInfo.floorInfo.id}</p>
                  <p><strong>층 레벨:</strong> {modalInfo.floorInfo.level}</p>
                </div>
              )}
              <div className={styles.infoSection}>
                <h4>위치 정보</h4>
                <p><strong>화면 좌표:</strong> X: {modalInfo.positionInfo.screenX}, Y: {modalInfo.positionInfo.screenY}</p>
                <p><strong>월드 좌표:</strong> X: {modalInfo.positionInfo.worldX}, Y: {modalInfo.positionInfo.worldY}</p>
                <p><strong>클릭 시간:</strong> {modalInfo.positionInfo.timestamp}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Map;
