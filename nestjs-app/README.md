# NestJS-App

This is a sample application that prints logs to container upon exception handling. Those logs are forwarded by **Docker Logging Driver for Loki** to **Loki** instance running inside another docker container in the same host through port mapping in the host `localhost` interface.

```bash
# build the API image
docker build -t test-nest-api:v1 .

# run the containers
docker compose up -d
```