# 갈지도 배포 가이드

## 🚀 빠른 시작

```bash
cd /Users/kscold/Desktop/galjido

# 1. 백엔드 실행 (ubuntu-galjido 컨테이너에서)
docker exec -it ubuntu-galjido bash -c "cd /app-build && ./gradlew bootRun &"

# 2. Nginx + 프론트엔드 실행
docker-compose up -d

# 3. 접속
# http://galjido.kscold.com
```

## 📋 상세 가이드

### 1단계: 백엔드 실행

백엔드는 `ubuntu-galjido` 컨테이너(포트 8081)에서 실행:

```bash
docker exec -it ubuntu-galjido bash
cd /app-build
./gradlew bootRun
```

### 2단계: 프론트엔드 + Nginx 실행

```bash
cd /Users/kscold/Desktop/galjido
docker-compose up -d
```

### 3단계: 확인

- **메인**: http://galjido.kscold.com
- **API**: http://galjido.kscold.com/api
- **어드민**: http://galjido.kscold.com/admin/login

## 🔧 명령어

```bash
# 로그 확인
docker-compose logs -f

# 재시작
docker-compose restart

# 중지
docker-compose down

# 재빌드
docker-compose up -d --build
```

## 📊 구조

```
http://galjido.kscold.com (80)
    ↓
  Nginx
    ├─ / → Frontend:3000
    └─ /api → Backend:8081
```

완전히 독립적:
- `galjido.kscold.com` → 갈지도
- `control.kscold.com` → kscold-control (기존 서비스)
