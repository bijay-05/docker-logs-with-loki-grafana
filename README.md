# docker-logs-with-loki-grafana

We will use docker logging driver for **Loki** to forwards logs from docker container running **NodeJS** application to **Loki** instance, and connect the datasource to **Grafana** for visualizing logs and build few key metrics dashboard using queries.

> [!Important]
> First and most importantly, install the docker logging driver for loki.

```bash
docker plugin install grafana/loki-docker-driver:3.6.0-amd64 --alias loki --grant-all-permissions

## for ARM machines
docker plugin install grafana/loki-docker-driver:3.6.0-arm64 --alias loki --grant-all-permissions
```

Add following configuration to service definition section for **NodeJS** application on `docker-compose.yml` file

```yml
version: "3"
services:
  backend-api:
    image: random-node-app:v1
    logging:
      driver: loki
      options:
        loki-url: http://<LOKI_URL>:3100/loki/api/v1/push
        loki-pipeline-stages: |
          - regex:
              expression: '(level|lvl|severity)=(?P<level>\w+)'
          - labels:
              level:
    ports:
      - "3000:3000"
```
