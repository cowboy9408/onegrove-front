"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import Loading from "@/app/components/common/loading";
import "./style.scss";

const LifestyleMap = () => {
  const locale = useLocale();
  const mapContainerRef = useRef(null);
  const imageRef = useRef(null);
  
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
  const scaleSteps = [0.4, 0.6, 0.8, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3];
  const currentScaleIndex = scaleSteps.indexOf(scale);

  // 확대
  const zoomIn = () => {
    if (currentScaleIndex < scaleSteps.length - 1) {
      setScale(scaleSteps[currentScaleIndex + 1]);
    }
  };

  // 축소
  const zoomOut = () => {
    if (currentScaleIndex > 0) {
      setScale(scaleSteps[currentScaleIndex - 1]);
    }
  };

  // 드래그/터치 시작
  const handleStart = (e) => {
    if (scale > 1) {
      setIsDragging(true);
      const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
      const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
      setDragStart({
        x: clientX - position.x,
        y: clientY - position.y
      });
    }
  };

  // 드래그/터치 중
  const handleMove = (e) => {
    if (isDragging && scale > 1) {
      e.preventDefault(); // 터치 스크롤 방지
      const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
      const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
      const newX = clientX - dragStart.x;
      const newY = clientY - dragStart.y;
      
      // 드래그 범위 제한
      const container = mapContainerRef.current;
      const image = imageRef.current;
      
      if (container && image) {
        const containerRect = container.getBoundingClientRect();
        const imageRect = image.getBoundingClientRect();
        
        const maxX = Math.max(0, (imageRect.width - containerRect.width) / 2);
        const maxY = Math.max(0, (imageRect.height - containerRect.height) / 2);
        
        setPosition({
          x: Math.max(-maxX, Math.min(maxX, newX)),
          y: Math.max(-maxY, Math.min(maxY, newY))
        });
      }
    }
  };

  // 드래그/터치 종료
  const handleEnd = () => {
    setIsDragging(false);
  };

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

  // 이벤트 리스너 등록
  useEffect(() => {
    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleEnd);
    document.addEventListener("touchmove", handleMove, { passive: false });
    document.addEventListener("touchend", handleEnd);
    
    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseup", handleEnd);
      document.removeEventListener("touchmove", handleMove);
      document.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, dragStart, scale]);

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

        {/* 로딩 상태 */}
        {/* {imageLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>지도를 불러오는 중...</p>
          </div>
        )} */}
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
            opacity: imageLoading || imageError ? 0 : 1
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