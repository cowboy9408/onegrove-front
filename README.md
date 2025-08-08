# One Grove Frontend Project

원그로브(One Grove) 프론트엔드 프로젝트입니다.
Next.js 14 기반의 다국어 지원 웹사이트+인앱브라우저용 페이지입니다.

## 프로젝트 개요

- **프로젝트명**: One Grove Frontend
- **기술스택**: Next.js 14, React 18, JavaScript (JS), SCSS, Tailwind CSS
- **다국어 지원**: 국문(ko), 영문(en)
- **인증 시스템**: JWT 기반 인증
- **상태관리**: Zustand, SWR
- **애니메이션**: GSAP, Framer Motion
- **지도**: Dabeeo Maps (https://api-sample.dabeeomaps.com/mapOption)

## 프로젝트 구조

```
front/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # 로그인 기반 페이지
│   │   └── [locale]/
│   │       ├── user/             # 사용자 페이지
│   │       └── work/             # 예약 페이지
│   │           ├── executiveroom/
│   │           ├── guestservices/
│   │           ├── meetingroom/
│   │           └── relaxroom/
│   ├── (public)/                 # 비로그인 페이지
│   │   └── [locale]/
│   │       ├── about/            # 회사 소개
│   │       ├── lifestyle/        # lifestyle 서브메인 및 상세
│   │       ├── whatson/          # event & promotion, Stories of One Grove, Press & media
│   │       ├── work/             # work 서브메인
│   │       └── utils/            # 기타 유틸리티 페이지
│   ├── api/                      # API 라우트
│   ├── components/               # 재사용 가능한 컴포넌트
│   │   ├── auth/                 # 인증 관련 컴포넌트
│   │   ├── common/               # 공통 컴포넌트
│   │   ├── lifestyle/            # 라이프스타일 관련
│   │   ├── whatson/              # 이벤트 관련
│   │   └── work/                 # work 서브메인
│   ├── context/                  # React Context
│   ├── hooks/                    # Custom Hooks
│   ├── layouts/                  # 레이아웃 컴포넌트
│   ├── lib/                      # 유틸리티 라이브러리
│   └── store/                    # Zustand 스토어
├── dictionaries/                 # 다국어 번역 파일
├── i18n/                         # 국제화 설정
├── public/                       
│   ├── images/                   # 이미지 파일
│   ├── font/                     # 폰트 파일
│   └── download/                 # 다운로드 파일
└── style/                        # 글로벌 스타일
```

## 상세

### Environment

- Node.js 22.14 
- yarn

### 설치 및 실행

```bash
# 의존성 설치
yarn install

# 개발 서버 실행 (포트 3001)
yarn dev

# 프로덕션 빌드
yarn build

# 프로덕션 서버 실행
yarn start

# 린트 검사
yarn lint
```

### 환경 변수 설정

`.env.local` 파일을 생성하고 다음 변수들을 설정

```env
NEXT_PUBLIC_API_BASE_URL=https://frontapi-dev.onegrove.kr
```

## 다국어 지원

### 지원 언어
- `dictionaries/ko.json` - 국문
- `dictionaries/en.json` - 영어

### 사용법
```javascript
import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('mainPage');
  
  return <h1>{t('title')}</h1>;
}
```

## 인증 시스템

### 인증 구조
- **JWT 기반**: Access Token과 Refresh Token 사용
- **클라이언트 사이드**: LoginModal을 통한 인증 처리
- **보호된 라우트**: `(auth)` 폴더 내 페이지들

### 인증 관련 컴포넌트
- `components/auth/LoginModal.js` - 로그인 모달
- `components/auth/PwChangeModal.js` - 비밀번호 변경
- `components/auth/Pw30DaysChangeModal.js` - 30일 비밀번호 변경

### 인증 상태 관리
- `context/AuthProvider.js` - 인증 컨텍스트
- `store/auth.js` - Zustand 인증 스토어
- `hooks/useAuth.js` - 인증 커스텀 훅

## 스타일링

### 스타일 시스템
- **SCSS**: 메인 스타일링 시스템
- **Tailwind CSS**: tailwind.config.js 가이드 적용
- **CSS Modules**: 컴포넌트별 스타일 별도 사용

### 주요 스타일 파일
- `style/common.scss` - 글로벌 스타일
- `style/_variables.scss` - SCSS 변수
- `app/globals.css` - 글로벌 CSS

### 컴포넌트별 스타일
각 컴포넌트는 자체 스타일 파일을 가집니다:
- `component-name/style.scss` - SCSS 소스
- `component-name/style.css` - 컴파일된 CSS
- `component-name/style.css.map` 

## 주요 페이지 구조

### 1. 메인 (`/`)
- 키비주얼 섹션
- What's On 섹션
- In One Grove 섹션
- Works 섹션

### 2. Lifestyle (`/lifestyle`)
- 서브메인
- 브랜드 소개
- 상세 정보
- 지도 연동

### 3. What's On (`/whatson`)
- 서브메인
- 이벤트 & 프로모션
- Stories of One Grove
- Press & Media
- Neighborhood

### 4. Work (`/work`)
- 서브메인
- meeting room / executive room 예약
- 방문 예약
- sleeping room 예약

### 5. user (`/user`)
- 개인정보 수정

## 주요 라이브러리

### UI
- **GSAP**: 애니메이션
- **Framer Motion**: React 애니메이션
- **Swiper**: 슬라이더
- **Ant Design**: UI 컴포넌트

### 데이터 관리
- **SWR**: 데이터 패칭
- **Zustand**: 상태 관리
- **Axios**: HTTP 클라이언트

### 지도 & 캘린더
- **Dabeeo Maps**: 지도 서비스
- **FullCalendar**: 캘린더 컴포넌트
- **React Big Calendar**: 대용량 캘린더

### 기타
- **next-intl**: 국/영문 다국어파일 처리 
- **js-cookie**: 쿠키 관리
- **jsonwebtoken**: JWT 처리

## API 연동

### API 설정
- **dev**: `https://frontapi-dev.onegrove.kr`
- **prod**: `https://front-api.onegrove.kr`

### 주요 API 엔드포인트
- `/api/auth/login` - 로그인
- `/api/auth/refresh` - 토큰 갱신
- `/api/submit-request` - 요청 제출

### API 프록시 설정
`next.config.js`에서 개발/프로덕션 환경에 따른 API 프록시 설정

## 빌드 & 배포

### 빌드 프로세스
```bash
# 프로덕션 빌드
yarn build
next build

# 정적 파일 최적화
- 이미지 최적화 (Sharp)
- CSS 압축
- 콘솔 로그 제거 (프로덕션)
```

### 배포 환경
- **개발**: 로컬 개발 서버 (포트 3001)

## SEO & 메타데이터

### 메타데이터 설정
- 동적 메타데이터 생성
- Open Graph 태그
- 구글/네이버 사이트 인증
- 다국어 메타데이터

### Google Tag Manager
- GTM ID: `GTM-WGD294FS`
- 페이지 추적 및 분석

## 개발 가이드

### 컴포넌트 작성 규칙
1. 컴포넌트별 폴더 생성
2. `page.js`or `index.js`(또는 컴포넌트명.js)
3. `style.scss` - 스타일 파일
4. 필요한 경우 하위 컴포넌트 추가

### 스타일 작성 규칙
1. SCSS 사용
2. 최대한 tailwind 활용
3. 반응형 디자인 고려
4. 컴포넌트별 스타일 격리

### 다국어 처리
1. ko.json, en.json에 object 형식으로 구성
2. 컴포넌트에서 `useTranslations` 훅 사용


### 디버깅
```bash
# 개발 모드에서 콘솔 로그 확인
yarn dev

# 린트 오류 확인
yarn lint

# 빌드 오류 확인
yarn build
```

---

**참고**: 이 문서는 프로젝트 인수인계를 위해 작성되었으며, 프로젝트 진행 상황에 따라 내용이 변경될 수 있습니다.
