import { mutate } from 'swr';

// 모든 SWR 캐시를 무효화하는 함수
export const invalidateAllSWR = () => {
  // 모든 SWR 키를 무효화
  mutate(() => true, undefined, { revalidate: true });
};

// 특정 패턴의 SWR 키들을 무효화하는 함수
export const invalidateSWRByPattern = (pattern) => {
  mutate(
    (key) => {
      if (typeof key === 'string') {
        return key.includes(pattern);
      }
      return false;
    },
    undefined,
    { revalidate: true }
  );
};

// work 관련 페이지의 SWR 캐시를 무효화하는 함수
export const invalidateWorkPagesSWR = () => {
  // work 페이지에서 사용하는 API 패턴들
  const workApiPatterns = [
    '/api/v1/meeting/',
    '/api/v1/sleep/',
    '/api/v1/banner/',
  ];
  
  workApiPatterns.forEach(pattern => {
    invalidateSWRByPattern(pattern);
  });
};

// 로그인/로그아웃 시 모든 캐시를 무효화하는 함수
export const invalidateOnAuthChange = () => {
  invalidateAllSWR();
}; 