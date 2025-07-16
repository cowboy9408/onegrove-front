"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import Loading from "@/app/components/common/loading";
import "./style.scss";

const LifestyleMap = () => {
  const locale = useLocale();
  const mapContainerRef = useRef(null);
  const imageRef = useRef(null);
  const rafRef = useRef(null); // requestAnimationFrame 참조
  const boundaryRef = useRef({ maxX: 0, maxY: 0 }); // 드래그 경계 캐시
  
  // 층별 데이터
  const floors = [
    { id: "B2F", image: "/images/lifestyle/B2F.jpg", name: locale === "ko" ? "지하 2층" : "B2F" },
    { id: "B1F", image: "/images/lifestyle/B1F.jpg", name: locale === "ko" ? "지하 1층" : "B1F" },
    { id: "1F", image: "/images/lifestyle/1F.jpg", name: locale === "ko" ? "1층" : "1F" },
    { id: "2F", image: "/images/lifestyle/2F.jpg", name: locale === "ko" ? "2층" : "2F" }
  ];

  // 상태 관리
  const [activeFloor, setActiveFloor] = useState("1F"); // 기본 선택: 1층
  const [scale, setScale] = useState(1); // 확대/축소 배율
  const [position, setPosition] = useState({ x: 0, y: 0 }); // 이미지 위치
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  // 확대/축소 단계 (10단계)
  const scaleSteps = [0.4, 0.6, 0.8, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5];
  const currentScaleIndex = scaleSteps.indexOf(scale);

  // 드래그 경계 계산 및 캐시
  const updateBoundary = useCallback(() => {
    const container = mapContainerRef.current;
    const image = imageRef.current;
    
    if (container && image) {
      const containerRect = container.getBoundingClientRect();
      const imageRect = image.getBoundingClientRect();
      
      boundaryRef.current = {
        maxX: Math.max(0, (imageRect.width - containerRect.width) / 2),
        maxY: Math.max(0, (imageRect.height - containerRect.height) / 2)
      };
    }
  }, []);

  // 확대
  const zoomIn = useCallback(() => {
    if (currentScaleIndex < scaleSteps.length - 1) {
      setScale(scaleSteps[currentScaleIndex + 1]);
    }
  }, [currentScaleIndex, scaleSteps]);

  // 축소
  const zoomOut = useCallback(() => {
    if (currentScaleIndex > 0) {
      setScale(scaleSteps[currentScaleIndex - 1]);
    }
  }, [currentScaleIndex, scaleSteps]);

  // 드래그/터치 시작
  const handleStart = useCallback((e) => {
    if (scale > 1) {
      setIsDragging(true);
      const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
      const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
      setDragStart({
        x: clientX - position.x,
        y: clientY - position.y
      });
      updateBoundary(); // 드래그 시작 시 한번만 경계 계산
    }
  }, [scale, position, updateBoundary]);

  // 드래그/터치 중
  const handleMove = useCallback((e) => {
    if (isDragging && scale > 1) {
      e.preventDefault(); // 터치 스크롤 방지
      
      const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
      const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
      const newX = clientX - dragStart.x;
      const newY = clientY - dragStart.y;
      
      // requestAnimationFrame으로 부드러운 드래그
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      rafRef.current = requestAnimationFrame(() => {
        const { maxX, maxY } = boundaryRef.current;
        
        setPosition({
          x: Math.max(-maxX, Math.min(maxX, newX)),
          y: Math.max(-maxY, Math.min(maxY, newY))
        });
      });
    }
  }, [isDragging, scale, dragStart]);

  // 드래그/터치 종료
  const handleEnd = useCallback(() => {
    setIsDragging(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
  }, []);

  // 마우스 휠로 확대/축소
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    
    if (e.deltaY < 0) {
      // 휠을 위로 (확대)
      zoomIn();
    } else {
      // 휠을 아래로 (축소)
      zoomOut();
    }
  }, [zoomIn, zoomOut]);

  // 층 변경시 위치 리셋
  const handleFloorChange = (floorId) => {
    setActiveFloor(floorId);
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setImageLoading(true);
    setImageError(false);
  };

  // 이미지 로딩 완료
  const handleImageLoad = () => {
    setImageLoading(false);
    setImageError(false);
    // 이미지 로딩 완료 후 경계 업데이트
    setTimeout(updateBoundary, 0);
  };

  // 이미지 로딩 에러
  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  // 컴포넌트 마운트 시 기본값으로 초기화
  useEffect(() => {
    setActiveFloor("1F");
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setImageLoading(true);
    setImageError(false);
  }, []);

  // scale 변경시 경계 업데이트
  useEffect(() => {
    if (!imageLoading && !imageError) {
      setTimeout(updateBoundary, 0);
    }
  }, [scale, updateBoundary, imageLoading, imageError]);

  // 이벤트 리스너 등록
  useEffect(() => {
    const container = mapContainerRef.current;
    
    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleEnd);
    document.addEventListener("touchmove", handleMove, { passive: false });
    document.addEventListener("touchend", handleEnd);
    
    // 마우스 휠 이벤트 추가
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }
    
    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseup", handleEnd);
      document.removeEventListener("touchmove", handleMove);
      document.removeEventListener("touchend", handleEnd);
      
      // 마우스 휠 이벤트 제거
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }

      // requestAnimationFrame 정리
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleMove, handleEnd, handleWheel]);

  const currentFloor = floors.find(floor => floor.id === activeFloor);

  return (
    <div className="lifestyle-map">
      {/* 층별 탭 */}
      <div className="floor-tabs">
        {floors.map((floor) => (
          <button
            key={floor.id}
            className={`floor-tab ${activeFloor === floor.id ? "active" : ""}`}
            onClick={() => handleFloorChange(floor.id)}
          >
            {floor.name}
          </button>
        ))}
      </div>

      {/* 지도 컨테이너 */}
      <div 
        className="map-container" 
        ref={mapContainerRef}
        style={{
          touchAction: 'none', // 모바일에서 기본 터치 동작 방지
          userSelect: 'none'   // 텍스트 선택 방지
        }}
      >
        {/* 확대/축소 버튼 */}
        <div className="zoom-controls">
          <button 
            className="zoom-btn zoom-in"
            onClick={zoomIn}
            disabled={currentScaleIndex >= scaleSteps.length - 1}
          >
            <Image
              src="/images/icon/icon_plus.svg"
              alt="zoom-in"
              width={24}
              height={24}
            />
          </button>
          <button 
            className="zoom-btn zoom-out"
            onClick={zoomOut}
            disabled={currentScaleIndex <= 0}
          >
            <Image
              src="/images/icon/icon_minus.svg"
              alt="zoom-out"
              width={24}
              height={24}
            />
          </button>
        </div>

        <Loading visible={imageLoading} />

        {/* 에러 상태 */}
        {imageError && (
          <div className="error-overlay">
            <p>이미지를 불러올 수 없습니다.</p>
            <button onClick={() => handleFloorChange(activeFloor)}>
              다시 시도
            </button>
          </div>
        )}

        {/* 이미지 */}
        <div 
          className="image-wrapper"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            cursor: scale > 1 ? (isDragging ? "grabbing" : "grab") : "default",
            opacity: imageLoading || imageError ? 0 : 1,
            touchAction: 'none', // 모바일에서 기본 터치 동작 방지
            WebkitUserSelect: 'none', // Safari 텍스트 선택 방지
            userSelect: 'none'
          }}
          onMouseDown={handleStart}
          onTouchStart={handleStart}
        >
          <Image
            ref={imageRef}
            src={currentFloor.image}
            alt={currentFloor.name}
            width={800}
            height={600}
            className="map-image"
            draggable={false}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        </div>
      </div>
    </div>
  );
};

export default LifestyleMap; 