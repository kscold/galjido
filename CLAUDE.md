# 갈지도 (GalJiDo) - 프로젝트 가이드

## 프로젝트 개요
"갈지도 몰라" + "지도" = **갈지도**
사진만 올리면 방문 기록이 자동으로 쌓이고, AI가 "안 가봤는데 좋아할 곳"을 맥락에 맞게 추천하는 서비스.
핵심 페인포인트: "갔던 곳 거르기" - 기존 맛집 앱은 추천만 하고, 내가 가본 곳을 빼주는 기능이 없음.

## 기술 스택
- **Frontend**: Next.js (TypeScript, Tailwind CSS, App Router, src/ 디렉토리)
- **Backend**: Spring Boot 3.4.3 (Java, Gradle)
- **Database**: PostgreSQL + PostGIS (위치 기반 쿼리)
- **AI**: OpenAI API (GPT-4o, GPT-4o Vision, DALL-E, Embedding)
- **Map**: 카카오맵 API (Reverse Geocoding, 장소 검색)
- **배포**: Vercel (프론트) + AWS/NCP (백엔드)

## 프로젝트 구조

```
galjido/
├── frontend/                          # Next.js 앱
│   ├── src/
│   │   ├── app/                       # App Router 페이지
│   │   ├── components/                # React 컴포넌트
│   │   ├── lib/                       # 유틸리티, API 클라이언트
│   │   └── types/                     # TypeScript 타입 정의
│   ├── public/
│   └── package.json
├── backend/                           # Spring Boot 앱
│   ├── src/main/java/com/galjido/
│   │   ├── GaljidoApplication.java    # 메인 엔트리포인트
│   │   ├── domain/                    # 도메인별 패키지
│   │   │   ├── user/                  # 사용자 (entity, dto, repository, service, controller)
│   │   │   ├── visit/                 # 방문 기록
│   │   │   ├── taste/                 # 취향 프로필
│   │   │   └── recommend/             # AI 추천
│   │   ├── global/                    # 전역 설정
│   │   │   ├── config/                # CORS, Security 등
│   │   │   ├── error/                 # 글로벌 에러 핸들링
│   │   │   └── util/                  # 공통 유틸리티
│   │   └── infra/                     # 외부 서비스 연동
│   │       ├── openai/                # OpenAI API
│   │       └── kakaomap/              # 카카오맵 API
│   ├── src/main/resources/
│   │   └── application.yml
│   └── build.gradle
├── .gitignore
├── CLAUDE.md
└── README.md
```

## 백엔드 아키텍처 패턴

### 패키지 구조: 도메인 중심 (DDD-lite)
각 도메인은 `controller → service → repository → entity` 레이어를 가짐.
```
domain/{도메인명}/
├── controller/    # REST API 엔드포인트
├── service/       # 비즈니스 로직
├── repository/    # JPA Repository
├── entity/        # JPA Entity
└── dto/           # Request/Response DTO
```

### 코드 컨벤션
- **Lombok 사용 안함** (Java 25 호환 이슈) → 직접 생성자/getter 작성 또는 Java Record 활용
- **DTO**: Request/Response 분리, Java Record 사용 권장
- **Entity**: `@Entity` + `@Table` 명시, ID는 `@GeneratedValue(strategy = GenerationType.IDENTITY)`
- **API 응답**: 일관된 JSON 구조 (`{ "status": 200, "data": {...}, "message": "..." }`)
- **예외 처리**: `@RestControllerAdvice`로 글로벌 핸들링
- **서비스**: `@Service` + `@Transactional` 기본 적용

### 외부 서비스 연동 (infra/)
외부 API 호출은 `infra/` 패키지에서 처리. 도메인 레이어에서는 인터페이스로만 의존.
- `infra/openai/` - OpenAI GPT-4o, Vision, Embedding, DALL-E 호출
- `infra/kakaomap/` - 카카오맵 Reverse Geocoding, 장소 검색

## 프론트엔드 아키텍처 패턴

### Next.js App Router
- 페이지: `src/app/` 디렉토리
- 컴포넌트: `src/components/` (공통 UI 컴포넌트)
- API 클라이언트: `src/lib/api.ts` (백엔드 통신)
- 타입: `src/types/` (공유 타입 정의)

### 코드 컨벤션
- TypeScript strict mode
- Tailwind CSS로 스타일링 (인라인 클래스)
- 서버 컴포넌트 기본, 클라이언트 컴포넌트는 `"use client"` 명시
- fetch 또는 axios로 백엔드 API 호출 (`http://localhost:8080/api/...`)

## 데이터베이스 설계 (PostgreSQL + PostGIS)

### 테이블

```sql
-- 사용자
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

-- 방문 기록
CREATE TABLE visits (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    place_name VARCHAR(255),
    address VARCHAR(500),
    location GEOGRAPHY(POINT, 4326),  -- PostGIS 좌표
    visited_at TIMESTAMP,
    photo_url VARCHAR(500),
    food_type VARCHAR(100),           -- AI 분석 결과
    atmosphere VARCHAR(100),          -- AI 분석 결과
    price_range VARCHAR(50),          -- AI 분석 결과
    satisfaction_score FLOAT,         -- AI 추정 만족도
    ai_analysis JSONB,                -- 전체 AI 분석 결과
    created_at TIMESTAMP DEFAULT NOW()
);

-- 취향 프로필 (AI가 자동 갱신)
CREATE TABLE taste_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) UNIQUE,
    food_preferences JSONB,           -- {"일식": 0.35, "양식": 0.28, ...}
    atmosphere_preferences JSONB,     -- {"조용한": 0.6, "활기찬": 0.3, ...}
    price_range JSONB,                -- {"min": 15000, "max": 30000}
    active_areas JSONB,               -- {"강남": 0.45, "홍대": 0.25, ...}
    updated_at TIMESTAMP DEFAULT NOW()
);

-- PostGIS 인덱스
CREATE INDEX idx_visits_location ON visits USING GIST(location);
```

## API 엔드포인트

```
POST   /api/auth/login              # 로그인
POST   /api/auth/register           # 회원가입

POST   /api/visits/upload           # 사진 업로드 → 방문 기록 생성
GET    /api/visits                   # 내 방문 기록 조회
GET    /api/visits/map               # 지도용 방문 기록 (좌표)
GET    /api/visits/stats             # 방문 통계

POST   /api/recommend               # AI 맞춤 추천 요청
POST   /api/recommend/group         # 그룹 추천 요청

GET    /api/profile/taste           # 내 취향 프로필 조회
GET    /api/share/:userId           # 공유 맛집 지도 조회
```

## 핵심 기능 상세

### 1. 사진 기반 방문 기록 자동 구축
**흐름**: 사진 업로드 → EXIF에서 GPS 좌표 + 날짜 추출 → GPT-4o Vision이 사진 분석 (음식 종류, 인테리어, 분위기, 가격대 추정) → 카카오맵 Reverse Geocoding으로 좌표 → 상호명 변환 → DB에 방문 기록 + 취향 데이터 저장

**EXIF 추출 항목**: GPS 좌표 (위도/경도), 촬영 날짜, 카메라 정보
**GPT-4o Vision 분석 항목**: 음식 종류, 분위기/인테리어, 예상 가격대, 만족도 추정

### 2. "오늘 뭐 먹지?" AI 맞춤 추천
**입력**: 누구랑 (커플/친구/혼자), 어디서 (GPS 위치), 분위기, 예산
**자동 수집**: 날씨, 시간대
**처리 흐름**:
1. 방문 기록 DB에서 제외 필터 적용 (PostGIS 반경 쿼리)
2. 카카오 지역 검색 API로 후보군 조회
3. GPT-4o가 취향 프로필 기반 최종 추천 (3-5개) + 코스 동선 생성

### 3. 나만의 맛집 지도 시각화
- 카카오맵 위에 방문 장소 마킹
- 카테고리별 필터 (음식 종류, 만족도, 날짜)
- 공유 가능한 카드/링크 생성 (DALL-E로 공유 이미지 생성)

### 4. 그룹 추천 (보너스)
- 여러 사용자의 방문 기록 합산
- "모두가 안 가본 + 취향 교집합" 추천

## OpenAI API 활용

| API | 용도 |
|-----|------|
| GPT-4o Vision | 사진 → 음식/분위기/인테리어 분석 |
| GPT-4o | 맥락 기반 추천 + 코스 플래닝 |
| Embedding | 장소 간 유사도 계산 |
| DALL-E | 공유 카드/리포트 이미지 생성 |

## 환경 변수

### Backend (application.yml)
- `DB_USERNAME` / `DB_PASSWORD` - PostgreSQL 접속 정보
- `OPENAI_API_KEY` - OpenAI API 키
- `KAKAO_REST_API_KEY` - 카카오맵 REST API 키

### Frontend (.env.local)
- `NEXT_PUBLIC_KAKAO_JS_KEY` - 카카오맵 JavaScript API 키
- `NEXT_PUBLIC_API_URL` - 백엔드 API URL (기본: http://localhost:8080)

## 빌드 & 실행

```bash
# Frontend
cd frontend && npm install && npm run dev    # http://localhost:3000

# Backend
cd backend && ./gradlew bootRun              # http://localhost:8080
```

## 주의사항
- Lombok 사용 안함 (Java 25 호환 이슈)
- PostGIS 확장 필요: `CREATE EXTENSION postgis;`
- 카카오맵 API는 개발 단계 무료 티어 사용
- EXIF에 GPS 없는 사진은 수동 장소 검색 입력 폼 제공
