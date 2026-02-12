# 갈지도 (GalJiDo)

**"가본 곳은 빼고, 갈지도 모르는 곳만"**

사진만 올리면 방문 기록이 자동으로 쌓이고, AI가 안 가봤는데 좋아할 곳을 추천하는 서비스입니다.

## 🌟 주요 기능

### 1. 사진 기반 자동 방문 기록
- 사진 업로드 → EXIF GPS 추출 → GPT-4o Vision 분석 → 자동 기록
- 음식 종류, 분위기, 가격대, 만족도 AI 자동 분석
- 카카오맵 Reverse Geocoding으로 장소 정보 자동 추출

### 2. AI 맞춤 추천
- "오늘 뭐 먹지?" 상황별 추천 (누구랑, 어디서, 분위기, 예산)
- 가본 곳 자동 필터링 + 취향 분석 기반 추천
- GPT-4o가 최적의 코스 동선 생성

### 3. 소셜 로그인
- ✅ 카카오 로그인
- ✅ 구글 로그인
- 간편한 회원가입 및 로그인

### 4. 어드민 대시보드 (숨겨진 기능)
- 🔒 `/admin/login` - 어드민 전용 로그인
- 사용자 관리, 방문 기록 관리
- 전체 서비스 통계 조회
- 로컬 인증 (JWT 기반)

## 🛠 기술 스택

### Frontend
- **Next.js 14** (TypeScript, App Router)
- **Tailwind CSS** (디자인 시스템)
- **React Hooks** (상태 관리)
- **Axios** (API 통신)

### Backend
- **Spring Boot 3.4.3** (Java 17)
- **Spring Security** + **JWT** (인증/인가)
- **JPA/Hibernate** (ORM)
- **PostgreSQL + PostGIS** (위치 기반 데이터)

### AI & API
- **OpenAI GPT-4o Vision** (사진 분석)
- **OpenAI GPT-4o** (맞춤 추천)
- **카카오맵 API** (Reverse Geocoding, 장소 검색)

## 📦 프로젝트 구조

```
galjido/
├── frontend/          # Next.js 앱
│   ├── src/
│   │   ├── app/       # 페이지 (/, /map, /upload, /recommend, /admin)
│   │   ├── components/
│   │   ├── lib/api/   # API 클라이언트
│   │   └── types/     # TypeScript 타입
├── backend/           # Spring Boot 앱
│   ├── src/main/java/com/galjido/
│   │   ├── domain/
│   │   │   ├── user/      # 사용자 관리
│   │   │   ├── visit/     # 방문 기록
│   │   │   ├── taste/     # 취향 프로필
│   │   │   ├── recommend/ # AI 추천
│   │   │   └── admin/     # 어드민
│   │   ├── global/
│   │   │   ├── security/  # JWT, 인증
│   │   │   └── config/    # Spring Security
│   │   └── infra/
│   │       ├── oauth2/    # 소셜 로그인
│   │       ├── openai/    # OpenAI API
│   │       └── kakaomap/  # 카카오맵 API
└── CLAUDE.md          # 프로젝트 가이드
```

## 🚀 시작하기

### 1. 환경 변수 설정

#### Backend (.env)
```bash
# Database
DB_USERNAME=postgres
DB_PASSWORD=postgres

# JWT (256비트 이상 권장)
JWT_SECRET=your-very-long-secret-key

# OpenAI API
OPENAI_API_KEY=sk-...

# 카카오맵 API
KAKAO_REST_API_KEY=your_kakao_rest_api_key

# 카카오 OAuth2
KAKAO_CLIENT_ID=your_kakao_client_id
KAKAO_CLIENT_SECRET=your_kakao_client_secret
KAKAO_REDIRECT_URI=http://localhost:8080/api/oauth2/callback/kakao

# 구글 OAuth2
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8080/api/oauth2/callback/google
```

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_KAKAO_JS_KEY=your_kakao_js_key
NEXT_PUBLIC_KAKAO_CLIENT_ID=your_kakao_client_id
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```

### 2. PostgreSQL + PostGIS 설치
```bash
# PostgreSQL 설치
brew install postgresql@14

# PostGIS 확장 활성화
psql -d galjido -c "CREATE EXTENSION postgis;"
```

### 3. 백엔드 실행
```bash
cd backend
./gradlew bootRun
# http://localhost:8080
```

### 4. 프론트엔드 실행
```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

## 🔑 소셜 로그인 설정

### 카카오 로그인
1. [Kakao Developers](https://developers.kakao.com/) 접속
2. 애플리케이션 생성
3. **내 애플리케이션 > 앱 설정 > 요약 정보**: REST API 키 복사
4. **내 애플리케이션 > 제품 설정 > 카카오 로그인**: 활성화
5. **Redirect URI**: `http://localhost:8080/api/oauth2/callback/kakao` 등록
6. **동의항목**: 이메일, 닉네임 필수 동의로 설정

### 구글 로그인
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 프로젝트 생성
3. **API 및 서비스 > 사용자 인증 정보**: OAuth 2.0 클라이언트 ID 생성
4. **승인된 리디렉션 URI**: `http://localhost:8080/api/oauth2/callback/google` 추가
5. 클라이언트 ID와 Secret 복사

## 👨‍💼 어드민 계정 생성

어드민 계정은 직접 DB에 생성해야 합니다.

### SQL 직접 실행
```sql
-- 비밀번호: admin1234 (BCrypt 암호화)
INSERT INTO admins (username, password, created_at)
VALUES ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', NOW());
```

### 어드민 로그인
- URL: `http://localhost:3000/admin/login`
- 아이디/비밀번호 입력 후 로그인

## 📋 API 엔드포인트

### 인증
- `POST /api/auth/register` - 로컬 회원가입
- `POST /api/auth/login` - 로컬 로그인
- `GET /api/oauth2/callback/kakao` - 카카오 로그인 콜백
- `GET /api/oauth2/callback/google` - 구글 로그인 콜백

### 방문 기록
- `POST /api/visits/upload` - 사진 업로드
- `GET /api/visits` - 내 방문 기록
- `GET /api/visits/map` - 지도용 방문 기록
- `GET /api/visits/stats` - 방문 통계
- `GET /api/visits/:id` - 방문 기록 상세
- `DELETE /api/visits/:id` - 방문 기록 삭제

### 추천
- `POST /api/recommend` - AI 맞춤 추천
- `POST /api/recommend/group` - 그룹 추천

### 프로필
- `GET /api/profile` - 사용자 프로필
- `GET /api/profile/taste` - 취향 프로필
- `POST /api/profile/taste/update` - 취향 갱신

### 어드민 (ADMIN 권한 필요)
- `POST /api/admin/login` - 어드민 로그인
- `GET /api/admin/stats` - 전체 통계
- `GET /api/admin/users` - 사용자 목록
- `DELETE /api/admin/users/:id` - 사용자 삭제
- `GET /api/admin/visits` - 방문 기록 목록
- `DELETE /api/admin/visits/:id` - 방문 기록 삭제

## 🔒 보안

- **JWT 토큰**: 256비트 이상 시크릿 키 사용
- **비밀번호 암호화**: BCrypt (어드민 계정)
- **CORS**: 허용된 도메인만 접근 가능
- **Role 기반 권한**: USER, ADMIN 역할 분리
- **어드민 경로 숨김**: `/admin` 경로는 URL 직접 입력만 가능

## 📝 라이선스

MIT License

## 👨‍💻 개발자

- Frontend & Backend: Claude Sonnet 4.5
