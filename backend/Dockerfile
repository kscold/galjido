FROM eclipse-temurin:17-jdk AS builder

WORKDIR /app

# Gradle 래퍼와 소스 복사
COPY gradlew .
COPY gradle gradle
COPY build.gradle .
COPY settings.gradle .
COPY src src

# 빌드 (테스트 제외)
RUN chmod +x ./gradlew
RUN ./gradlew spotlessApply --no-daemon
RUN ./gradlew clean build -x test --no-daemon

# 런타임 이미지
FROM eclipse-temurin:17-jre

WORKDIR /app

# 빌드된 JAR 복사
COPY --from=builder /app/build/libs/*.jar app.jar

# 포트 노출
EXPOSE 8080

# 실행
ENTRYPOINT ["java", "-jar", "-Dspring.profiles.active=prod", "app.jar"]
