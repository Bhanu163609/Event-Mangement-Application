# Use OpenJDK image
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/event-backend.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
