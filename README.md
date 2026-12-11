# 🎬 MOVIE PICK

Vite + React + TypeScript + Tailwind CSS로 구현하는 영화 소개 웹 애플리케이션입니다.

## 실행 방법

로컬 JSON API 서버와 프론트엔드 개발 서버를 각각 터미널 2개에서 실행합니다.

### 1. API 서버 실행 (`server` 폴더)
```bash
cd server
uv run python -m http.server 8000
```

### 2. 프론트엔드 개발 서버 실행 (프로젝트 루트)
```bash
npm install
npm run dev
```

- API 데이터 확인: `http://localhost:8000/api/movies.json`
- 앱 접속 (Vite 프록시 적용): `http://localhost:5173`

## 기술 스택
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Local Mock Server**: Python `http.server` (`server/api/movies.json`)

## 주요 폴더 구조
```text
movie-pick/
├── server/
│   └── api/
│       └── movies.json        # 영화 4편 JSON 데이터
├── public/
│   ├── poster/                # 영화 포스터 이미지
│   └── stealcut/              # 추천 영화 스틸컷 이미지
├── src/
│   ├── components/            # UI 컴포넌트 (Header, MovieInfo, Synopsis, CastList, ReviewList, RecommendedMovies, MovieCard 등)
│   ├── utils/
│   │   └── movie.ts           # 상영 시간, 평균 평점, 관람 등급 배지, 별점 변환 함수
│   ├── types.ts               # 도메인 및 상태 타입 정의
│   └── App.tsx                # 서버 데이터 fetch 및 컴포넌트 조립
└── vite.config.ts             # /api -> localhost:8000 프록시 설정
```
