# Project Overview

UNDP App은 UN 개발 프로그램(UNDP)의 데이터를 분석하고 시각화하여 사용자들이 데이터 기반의 인사이트를 얻고 구체적인 액션을 취할 수 있도록 돕는 웹 애플리케이션입니다. Phoenix Framework와 React (Inertia.js)를 기반으로 구축되어 UNDP의 지속가능한 개발 목표(SDGs) 달성을 위한 데이터 분석과 의사결정을 지원합니다.

## 주요 기능
- 사용자 인증 시스템 (회원가입/로그인)
- 대시보드 (로그인 없이도 접근 가능)
- 프로젝트 관리
- 분석 도구
- 설정 관리

## 기술 스택
- **Backend**: Elixir/Phoenix Framework
- **Frontend**: React with TypeScript
- **UI Framework**: Tailwind CSS
- **State Management**: Inertia.js
- **Database**: PostgreSQL
- **Authentication**: bcrypt_elixir

# Setup Instructions

## 사전 요구사항
- Elixir 1.14 이상
- PostgreSQL `docker run -d --name postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres`
- Node.js (Frontend 빌드용)

## 설치 방법

1. 저장소 클론
```bash
git clone [repository-url]
cd undp_app
```

2. 의존성 설치
```bash
mix setup
```

3. 데이터베이스 설정
```bash
mix ecto.create
mix ecto.migrate
```

4. 서버 실행
```bash
mix phx.server
```
또는 Interactive Elixir 환경에서:
```bash
iex -S mix phx.server
```

5. 브라우저에서 [`localhost:4000`](http://localhost:4000) 접속

# API Documentation

## 인증 API

### POST /register
회원가입 엔드포인트
- **요청 본문**: 사용자 이메일, 비밀번호, 이름
- **응답**: 성공 시 사용자 정보 및 세션 토큰

### POST /login
로그인 엔드포인트
- **요청 본문**: 이메일, 비밀번호
- **응답**: 성공 시 사용자 정보 및 세션 토큰

### DELETE /users/log_out
로그아웃 엔드포인트
- **인증 필요**: Yes
- **응답**: 세션 종료 확인

## 주요 페이지 라우트

### GET /dashboard
대시보드 페이지 (인증 선택적)

### GET /projects
프로젝트 목록 페이지 (인증 선택적)

### GET /analytics
분석 페이지 (인증 선택적)

### GET /settings
설정 페이지 (인증 필요)

# Analysis Methodology

이 프로젝트는 다음과 같은 분석 방법론을 채택합니다:

1. **사용자 행동 분석**: 대시보드와 분석 페이지를 통해 사용자 활동 및 프로젝트 진행 상황을 추적
2. **실시간 데이터 처리**: Phoenix LiveView를 활용한 실시간 업데이트
3. **데이터 시각화**: React 컴포넌트를 통한 인터랙티브한 차트 및 그래프 제공

# Datasets Choice Justification

프로젝트에서 사용하는 주요 데이터셋:

1. **사용자 데이터**: PostgreSQL을 통한 안전한 사용자 정보 저장
2. **프로젝트 메타데이터**: 프로젝트 상태, 진행률, 관련 지표 저장
3. **분석 데이터**: 시계열 데이터 및 집계된 통계 정보

데이터베이스 선택 근거:
- **PostgreSQL**: ACID 준수, 복잡한 쿼리 지원, 확장성
- **Ecto**: 강력한 데이터베이스 추상화 및 마이그레이션 지원

# Key Findings

프로젝트 개발 과정에서의 주요 발견사항:

1. **Inertia.js 통합**: Phoenix와 React의 원활한 통합으로 SPA의 장점과 서버 사이드 렌더링의 이점을 모두 활용
2. **인증 유연성**: 선택적 인증을 통해 공개 대시보드와 개인화된 경험의 균형 달성
3. **모듈식 아키텍처**: Controller와 Component의 명확한 분리로 유지보수성 향상

# Technical Decision

## 아키텍처 결정사항

1. **Phoenix + Inertia.js**
   - 서버 사이드 라우팅의 단순함 유지
   - React의 풍부한 UI 경험 제공
   - SEO 친화적

2. **TypeScript 채택**
   - 타입 안정성으로 런타임 오류 감소
   - 개발 생산성 향상
   - 코드 자동완성 및 리팩토링 용이

3. **Tailwind CSS**
   - 유틸리티 우선 접근방식으로 빠른 UI 개발
   - 일관된 디자인 시스템
   - 번들 크기 최적화

4. **인증 전략**
   - bcrypt를 통한 안전한 비밀번호 해싱
   - 세션 기반 인증으로 상태 관리 단순화
   - 선택적 인증으로 접근성 향상

# Future Possibilities

## 향후 개선 및 확장 가능성

1. **기능 확장**
   - 고급 데이터 분석 및 머신러닝 통합
