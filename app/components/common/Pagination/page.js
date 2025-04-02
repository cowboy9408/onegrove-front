'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import './pagination.scss';

const NavArrow = ({ direction, disabled, onClick, color }) => (
  <button 
    type="button"
    onClick={onClick}
    className={`w-[32px] h-[32px] sm:w-[40px] sm:h-[40px]`}
    style={{ opacity: disabled ? 0.2 : 1 }}
    disabled={disabled}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
     >
      <rect x="0.5" y="0.5" width="39" height="39" rx="1.5" stroke="#E1E1E1" />
      {direction === 'first' && (
        <>
          <path
            d="M24 16L20 20L24 24"
            stroke={color === 'black' ? '#ffffff' : '#111111'}
          />
          <path
            d="M20 16L16 20L20 24"
            stroke={color === 'black' ? '#ffffff' : '#111111'}
          />
        </>
      )}
      {direction === 'left' && (
        <path
          d="M22 16L18 20L22 24"
          stroke={color === 'black' ? '#ffffff' : '#111111'}
        />
      )}
      {direction === 'right' && (
        <path
          d="M18 24L22 20L18 16"
          stroke={color === 'black' ? '#ffffff' : '#111111'}
        />
      )}
      {direction === 'last' && (
        <>
          <path
            d="M16 24L20 20L16 16"
            stroke={color === 'black' ? '#ffffff' : '#111111'}
          />
          <path
            d="M20 24L24 20L20 16"
            stroke={color === 'black' ? '#ffffff' : '#111111'}
          />
        </>
      )}
    </svg>
  </button>
);

export default function Pagination({
  pageable,
  currentPageNo,
  color = 'white'
}) {
  const { pageSize, totalElements } = pageable || {};
  const searchParams = useSearchParams();
  const router = useRouter();

  const totalPageLength = Math.ceil(totalElements / pageSize);
  const isAtStart = currentPageNo === 1;
  const isAtEnd = currentPageNo === totalPageLength;

  const pageList = useMemo(() => {
    const paginationLength = 5;
    const startPage =
      Math.ceil(currentPageNo / paginationLength) * paginationLength - (paginationLength - 1);
    const endPage = Math.min(startPage + paginationLength - 1, totalPageLength);
    return Array.from(
      { length: endPage - startPage + 1 },
      (_, i) => startPage + i
    );
  }, [currentPageNo, totalPageLength]);

  const goToPage = num => {
    const newSearchParams = new URLSearchParams(searchParams);

    newSearchParams.delete('detail');
    newSearchParams.set('currentPageNo', num.toString());
    router.push(`?${newSearchParams.toString()}`);
  };

  return totalPageLength > 0 ? (
    <div className="pagination flex justify-center items-center flex-wrap gap-[8px] mt-[60px] sm:mt-[100px]">
      <NavArrow
        direction="first"
        disabled={isAtStart}
        onClick={() => goToPage(1)}
        color={color}
      />
      <NavArrow
        direction="left"
        disabled={isAtStart}
        onClick={() => {
          if( currentPageNo > 1 ) {
            goToPage(currentPageNo - 1);
          }
        }}
        color={color}
      />

      {pageList.map(page => (
        <button 
          type="button"
          key={page}
          onClick={() => goToPage(page)}
          className={`px-[6px] sm:px-[12px] text-[12px] sm:text-[14px] font-medium ${
              page === currentPageNo ? 'opacity-100 pointer-events-none' : 'opacity-40'} ${ 
              color === 'black' ? 'text-themeWhite' : 'text-themeBlack' }
              hover:text-themeGreen`}
        >
          <span className={`${ page === currentPageNo ? 'font-medium' : '' } `}>{page}</span>
        </button>
      ))}

      <NavArrow
        direction="right"
        disabled={isAtEnd}
        onClick={() => {
          if( currentPageNo < totalPageLength ) {
            goToPage(currentPageNo + 1);
          }
        }}
        color={color}
      />
      <NavArrow
        direction="last"
        disabled={isAtEnd}
        onClick={() => goToPage(totalPageLength)}
        color={color}
      />
    </div>
  ) : null;
}