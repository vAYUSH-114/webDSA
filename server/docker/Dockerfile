FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \
    g++ \
    gcc \
    make \
    python3 \
    openjdk-21-jdk \
    bash \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY run.sh /run.sh

RUN chmod +x /run.sh

ENTRYPOINT ["/run.sh"]