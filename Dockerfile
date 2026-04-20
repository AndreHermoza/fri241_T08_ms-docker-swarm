# Stage 1: Build with Maven
FROM maven:3.9.0-eclipse-temurin-17-alpine AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Etapa 2: Ejecución (Runtime)
FROM amazoncorretto:17-alpine-jdk
WORKDIR /app

# 1. Instalamos curl para el Healthcheck
RUN apk add --no-cache curl

# 2. Copiamos el jar desde la etapa de construcción
COPY --from=builder /app/target/*.jar app.jar

# 3. Implementación del HEALTHCHECK
# Verifica cada 30 segundos si el endpoint /actuator/health responde 200 OK.
# --interval: cada cuánto se ejecuta.
# --timeout: cuánto espera la respuesta.
# --retries: intentos antes de marcar como "unhealthy".
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1

# 4. Ejecución de la aplicación
ENTRYPOINT ["java", "-jar", "app.jar"]


# docker build -t juan321/age-detector-be:1.0 .

# docker run -d --name age-detector-be -p 8085:8085 juan321/age-detector-be:1.0

# docker push juan321/age-detector-be:1.0