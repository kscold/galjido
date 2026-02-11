# 갈지도 (GalJiDo)

> "갈지도 몰라" + "지도" = **갈지도**

AI 기반 장소 추천 + 나만의 맛집 지도 서비스

## Tech Stack

- **Frontend**: Next.js (TypeScript, Tailwind CSS)
- **Backend**: Spring Boot (Java 17, Gradle)
- **Database**: PostgreSQL + PostGIS
- **AI**: OpenAI API (GPT-4o Vision, Embedding)
- **Map**: 카카오맵 API

## Project Structure

```
galjido/
├── frontend/    # Next.js App
├── backend/     # Spring Boot App
└── README.md
```

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev    # http://localhost:3000
```

### Backend
```bash
cd backend
./gradlew bootRun    # http://localhost:8080
```

## Environment Variables

### Backend (`backend/src/main/resources/application.yml`)
- `DB_USERNAME` / `DB_PASSWORD` - PostgreSQL 접속 정보
- `OPENAI_API_KEY` - OpenAI API 키
- `KAKAO_REST_API_KEY` - 카카오맵 REST API 키
