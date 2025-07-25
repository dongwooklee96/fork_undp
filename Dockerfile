# Find eligible builder and runner images on Docker Hub
ARG ELIXIR_VERSION=1.18.4
ARG OTP_VERSION=28.0.1
ARG DEBIAN_VERSION=bullseye-20250630-slim
ARG BUILDER_IMAGE="hexpm/elixir:${ELIXIR_VERSION}-erlang-${OTP_VERSION}-debian-${DEBIAN_VERSION}"
ARG RUNNER_IMAGE="debian:${DEBIAN_VERSION}"

FROM ${BUILDER_IMAGE} AS builder

# 빌드 종속성 및 Node.js 설치
RUN apt-get update -y && apt-get install -y \
  build-essential \
  git \
  curl \
  && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
  && apt-get install -y nodejs \
  && apt-get clean \
  && rm -f /var/lib/apt/lists/*_*

# 작업 디렉토리 설정
WORKDIR /app

# Hex, Rebar 설치
RUN mix local.hex --force \
  && mix local.rebar --force

# 환경 설정
ENV MIX_ENV="prod"

# 의존성 파일 복사 및 설치
COPY mix.exs mix.lock ./
RUN mix deps.get --only $MIX_ENV
RUN mkdir config

# 설정 파일 복사
COPY config/config.exs config/${MIX_ENV}.exs config/

# 의존성 컴파일
RUN mix deps.compile

# 프로젝트 파일 복사
COPY priv priv
COPY lib lib
COPY assets assets

# npm 의존성 설치 (assets/package.json 존재 시)
RUN if [ -f "assets/package.json" ]; then \
  cd assets && \
  npm install && \
  cd ..; \
  fi

# 애셋 배포
RUN mix assets.deploy

# 프로젝트 컴파일
RUN mix compile

# 런타임 설정 복사
COPY config/runtime.exs config/
COPY rel rel

# 릴리즈 빌드
RUN mix release

# 최종 이미지 스테이지
FROM ${RUNNER_IMAGE}

# 필수 시스템 패키지 설치
RUN apt-get update -y && \
  apt-get install -y \
  libstdc++6 \
  openssl \
  libncurses5 \
  locales \
  ca-certificates \
  && apt-get clean \
  && rm -f /var/lib/apt/lists/*_*

# 로케일 설정
RUN sed -i '/en_US.UTF-8/s/^# //g' /etc/locale.gen && locale-gen

ENV LANG=en_US.UTF-8
ENV LANGUAGE=en_US:en
ENV LC_ALL=en_US.UTF-8

WORKDIR "/app"
RUN chown nobody /app

ENV MIX_ENV="prod"

# 빌드된 릴리즈 복사
COPY --from=builder --chown=nobody:root /app/_build/${MIX_ENV}/rel/undp_app ./

USER nobody

# 서버 실행
CMD ["/app/bin/server"]

# ENV ECTO_IPV6 false
ENV ERL_AFLAGS = "-proto_dist inet6_tcp"
