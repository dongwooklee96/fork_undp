# 그린토피아 (Greentopia) 프로젝트 개요

![](docs/images/main.png)

접속 주소: [https://undp-app.fly.dev/](https://undp-app.fly.dev/)

본 프로젝트는 UN 개발 프로그램(UNDP)의 기후 재정 데이터를 분석하여 그린워싱(Greenwashing) 프로젝트를 파악하는 것을 주요 목적으로 합니다. 단순한 분석을 넘어서 사용자가 다양한 데이터셋과 머신러닝 모델을 선택하고 성능을 비교할 수 있는 통합 플랫폼 역할을 합니다.

사용자는 플랫폼을 통해 여러 머신러닝 알고리즘의 성능을 실시간으로 비교하고, 최적의 모델을 선택하여 실제 환경적 영향과 보고된 성과 간의 불일치를 탐지할 수 있습니다. 이를 통해 UNDP가 보다 투명하고 효과적인 기후 재정 프로젝트를 식별하고 지원할 수 있도록 데이터 기반의 인사이트를 제공합니다.

# 설치 및 실행 방법

## 사전 요구사항
- `.tool-versions` 에 `Erlang` 및 `Elixir` 버전 포함되어 있음, `asdf`를 사용하여 관리하는 경우 `asdf install` 명령어를 실행하여 필요한 버전을 설치합니다.
- `Erlang 27.3.4.2`
- `Elixir 1.18.3-otp-27`
- PostgreSQL `docker run -d --name postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres`
- Node.js `v22.3.0` (Frontend 빌드용)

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

5. 환경 변수 주입
```bash
ANTHROPIC_API_KEY=<user_api_key>
MOTHERDUCK_TOKEN=<user_token>
```

또는 Interactive Elixir 환경에서:
```bash
iex -S mix phx.server
```

5. 브라우저에서 [`localhost:4000`](http://localhost:4000) 접속

# API 문서

```
# 핵심 기능 API
GET     /settings                              UndpAppWeb.SettingsController :index              # 애플리케이션 설정 조회
POST    /projects/create                       UndpAppWeb.ProjectsController :create             # 새 프로젝트 생성
GET     /dashboard                             UndpAppWeb.DashboardController :dashboard         # 메인 대시보드
GET     /projects                              UndpAppWeb.ProjectsController :index              # 프로젝트 목록 조회
GET     /projects/:id/detail                   UndpAppWeb.ProjectDetailController :index         # 특정 프로젝트 상세 정보
POST    /projects/:id/start_training           UndpAppWeb.ProjectDetailController :start_training # 머신러닝 모델 훈련 시작
GET     /analytics                             UndpAppWeb.AnalyticsController :index             # 분석 결과 목록
GET     /analytics/:id/detail                  UndpAppWeb.AnalyticsDetailController :index       # 특정 분석 결과 상세보기

# 기본 페이지
GET     /                                      UndpAppWeb.PageController :home                   # 홈 페이지

# 인증 및 회원가입 (레거시)
GET     /register                              UndpAppWeb.RegisterController :index              # 회원가입 페이지
POST    /register                              UndpAppWeb.RegisterController :register           # 회원가입 처리
GET     /login                                 UndpAppWeb.LoginController :index                 # 로그인 페이지
POST    /login                                 UndpAppWeb.LoginController :login                 # 로그인 처리

# 개발 도구 - Phoenix LiveDashboard
GET     /dev/dashboard/css-:md5                Phoenix.LiveDashboard.Assets :css                 # LiveDashboard CSS 자원
GET     /dev/dashboard/js-:md5                 Phoenix.LiveDashboard.Assets :js                  # LiveDashboard JS 자원
GET     /dev/dashboard                         Phoenix.LiveDashboard.PageLive :home              # LiveDashboard 홈
GET     /dev/dashboard/:page                   Phoenix.LiveDashboard.PageLive :page              # LiveDashboard 페이지
GET     /dev/dashboard/:node/:page             Phoenix.LiveDashboard.PageLive :page              # 노드별 LiveDashboard 페이지
*       /dev/mailbox                           Plug.Swoosh.MailboxPreview []                     # 이메일 미리보기 (개발용)

# 백그라운드 작업 모니터링 - Oban
GET     /oban                                  Oban.Web.DashboardLive :home                      # Oban 대시보드 홈
GET     /oban/:page                            Oban.Web.DashboardLive :index                     # Oban 페이지별 조회
GET     /oban/:page/:id                        Oban.Web.DashboardLive :show                      # Oban 특정 작업 상세보기

# 사용자 관리 (Phoenix.LiveView 기반)
GET     /users/register                        UndpAppWeb.UserRegistrationLive :new              # 사용자 등록
GET     /users/log_in                          UndpAppWeb.UserLoginLive :new                     # 사용자 로그인
GET     /users/reset_password                  UndpAppWeb.UserForgotPasswordLive :new            # 비밀번호 재설정 요청
GET     /users/reset_password/:token           UndpAppWeb.UserResetPasswordLive :edit            # 비밀번호 재설정
POST    /users/log_in                          UndpAppWeb.UserSessionController :create          # 로그인 세션 생성
GET     /users/settings                        UndpAppWeb.UserSettingsLive :edit                 # 사용자 설정
GET     /users/settings/confirm_email/:token   UndpAppWeb.UserSettingsLive :confirm_email        # 이메일 확인
DELETE  /users/log_out                         UndpAppWeb.UserSessionController :delete          # 로그아웃
GET     /users/confirm/:token                  UndpAppWeb.UserConfirmationLive :edit             # 계정 확인
GET     /users/confirm                         UndpAppWeb.UserConfirmationInstructionsLive :new  # 계정 확인 안내

# WebSocket 연결
WS      /socket/websocket                      UndpAppWeb.UserSocket                             # 사용자 WebSocket 연결
WS      /live/websocket                        Phoenix.LiveView.Socket                           # LiveView WebSocket 연결
GET     /live/longpoll                         Phoenix.LiveView.Socket                           # LiveView Long Polling (GET)
POST    /live/longpoll                         Phoenix.LiveView.Socket                           # LiveView Long Polling (POST)
```

#  데이터 분석 방법론 (TODO)

## 주요 데이터 셋
- 주요 데이터 셋 선택에 대한 설명 및 근거

## 보조 데이터 셋
- 보조 데이터 셋 선택에 대한 설명 및 근거

# 데이터 처리 및 처리 방법 설명

[undp_dlt_dbt_pipeline](https://github.com/2025-UNDP-Data-Dive-Hackerton/undp_dlt_dbt_pipeline)
![](docs/images/data_pipeline.png)

```bash
── analyses
├── data
    ├── crs_data_2024.csv
    ├── crs_data_2023.csv
    └── crs_data_2022.csv
├── dbt_packages
├── logs
├── macros
├── seeds
├── snapshots
├── target
├── tests
├── CLAUDE.md
├── dbt_project.yml
├── package-lock.yml
├── packages.yml
├── profiles.yml
└── README.md
└── undp
    ├── schema.yml
    ├── source_crs_data.sql
    └── sources.yml
```

데이터 파이프라인은 위의 디렉터리 구조로 이루어져 있으며, 데이터 처리 및 처리 방법을 정의할 수 있습니다. 먼저 업로드 할 데이터를 `/data` 디렉터리에 올려주세요.

그 다음에 `/undp` 라는 디렉터리 안에 3가지의 파일이 있는 것을 확인할 수 있습니다.

- `schema.yml`: 데이터 스키마 정의 파일
- `source_crs_data.sql`: 데이터 소스 정의 파일
- `sources.yml`: 데이터 소스 정의 파일

`source_crs_data.sql` 파일에서는 데이터 소스 정의를 작성합니다. 이 파일은 데이터 소스를 정의하고, 데이터를 추출하고 변환하는 데 사용됩니다.
데이터를 업로드 하려면, `export MOTHERDUCK_TOKEN=your_token_here` 다음 명령어로 `MOTHERDUCK_TOKEN` 환경 변수를 설정한 후 `dbt run` 명령어를 실행합니다.

```
export MOTHERDUCK_TOKEN=your_token_here
dbt run
```

<details>
<summary>Donor-Recipient 매칭 분석 쿼리 보기</summary>

```sql
{{
  config(
    materialized='incremental',
    unique_key=['Year', 'DonorCode', 'RecipientCode', 'SectorCode'],
    on_schema_change='fail'
  )
}}

WITH donor_priorities AS (
    SELECT
        DonorName,
        DonorCode,
        Year,
        SectorCode,
        SectorName,
        SUM(USD_Commitment) as total_commitment,
        COUNT(*) as project_count
    FROM read_csv_auto('data/crs_data_*.csv')
    WHERE USD_Commitment > 0
    {% if is_incremental() %}
      AND Year > (SELECT MAX(Year) FROM {{ this }})
    {% endif %}
    GROUP BY DonorName, DonorCode, Year, SectorCode, SectorName
),

recipient_needs AS (
    SELECT
        RecipientName,
        RecipientCode,
        Year,
        SectorCode,
        SectorName,
        SUM(USD_Commitment) as total_received,
        COUNT(*) as project_count
    FROM read_csv_auto('data/crs_data_*.csv')
    WHERE USD_Commitment > 0
    {% if is_incremental() %}
      AND Year > (SELECT MAX(Year) FROM {{ this }})
    {% endif %}
    GROUP BY RecipientName, RecipientCode, Year, SectorCode, SectorName
),

donor_sector_rank AS (
    SELECT
        DonorName,
        DonorCode,
        Year,
        SectorCode,
        SectorName,
        total_commitment,
        ROW_NUMBER() OVER (PARTITION BY DonorName, DonorCode, Year ORDER BY total_commitment DESC) as donor_sector_rank
    FROM donor_priorities
),

recipient_sector_rank AS (
    SELECT
        RecipientName,
        RecipientCode,
        Year,
        SectorCode,
        SectorName,
        total_received,
        ROW_NUMBER() OVER (PARTITION BY RecipientName, RecipientCode, Year ORDER BY total_received DESC) as recipient_sector_rank
    FROM recipient_needs
),

-- Find potential matches where both donor priority and recipient need are high
potential_matches AS (
    SELECT
        d.Year,
        d.DonorName,
        d.DonorCode,
        r.RecipientName,
        r.RecipientCode,
        d.SectorCode,
        d.SectorName,
        d.total_commitment as donor_sector_commitment,
        r.total_received as recipient_sector_received,
        d.donor_sector_rank,
        r.recipient_sector_rank,
        -- Calculate match score (lower is better)
        (d.donor_sector_rank + r.recipient_sector_rank) as match_score,
        -- Check if there's already collaboration
        CASE
            WHEN EXISTS (
                SELECT 1 FROM read_csv_auto('data/crs_data_*.csv') crs
                WHERE crs.DonorCode = d.DonorCode
                AND crs.RecipientCode = r.RecipientCode
                AND crs.SectorCode = d.SectorCode
                AND crs.Year = d.Year
                {% if is_incremental() %}
                  AND crs.Year > (SELECT MAX(Year) FROM {{ this }})
                {% endif %}
            ) THEN 'EXISTING'
            ELSE 'POTENTIAL'
        END as collaboration_status
    FROM donor_sector_rank d
    CROSS JOIN recipient_sector_rank r
    WHERE d.Year = r.Year
    AND d.SectorCode = r.SectorCode
    AND d.donor_sector_rank <= 5  -- Top 5 sectors for donor
    AND r.recipient_sector_rank <= 5  -- Top 5 sectors for recipient
)

SELECT
    Year,
    DonorName,
    DonorCode,
    RecipientName,
    RecipientCode,
    SectorCode,
    SectorName,
    donor_sector_commitment,
    recipient_sector_received,
    donor_sector_rank,
    recipient_sector_rank,
    match_score,
    collaboration_status,
    -- Add some contextual information
    CASE
        WHEN match_score <= 4 THEN 'HIGH_PRIORITY'
        WHEN match_score <= 6 THEN 'MEDIUM_PRIORITY'
        ELSE 'LOW_PRIORITY'
    END as match_priority,
    -- Calculate potential impact based on donor capacity and recipient need
    ROUND(
        (donor_sector_commitment * recipient_sector_received) /
        NULLIF((donor_sector_commitment + recipient_sector_received), 0) * 2,
        2
    ) as potential_impact_score
FROM potential_matches
WHERE collaboration_status = 'POTENTIAL'  -- Focus on new opportunities
ORDER BY Year DESC, match_score ASC, potential_impact_score DESC
```

</details>

`schema.yml` 파일에서는 데이터 스키마를 정의합니다. 이 파일은 데이터의 구조를 정의하고, 데이터의 유효성을 검사하는 데 사용됩니다.

<details>
<summary>데이터 스키마 정의 보기</summary>

```yaml
version: 2

models:
  - name: source_crs_data
    description: "Analysis of potential donor-recipient matches based on sector priorities and needs"
    columns:
      - name: Year
        description: "Reporting year"
        data_tests:
          - not_null
      - name: DonorName
        description: "Name of the donor country/organization"
        data_tests:
          - not_null
      - name: DonorCode
        description: "Code identifying the donor country/organization"
        data_tests:
          - not_null
      - name: RecipientName
        description: "Name of recipient country"
        data_tests:
          - not_null
      - name: RecipientCode
        description: "Code of recipient country"
        data_tests:
          - not_null
      - name: SectorCode
        description: "Sector classification code"
        data_tests:
          - not_null
      - name: SectorName
        description: "Sector classification name"
        data_tests:
          - not_null
      - name: donor_sector_commitment
        description: "Total commitment amount by donor in this sector"
        data_tests:
          - dbt_utils.accepted_range:
              min_value: 0
              inclusive: true
      - name: recipient_sector_received
        description: "Total amount received by recipient in this sector"
        data_tests:
          - dbt_utils.accepted_range:
              min_value: 0
              inclusive: true
      - name: donor_sector_rank
        description: "Ranking of this sector for the donor (1 = highest priority)"
        data_tests:
          - dbt_utils.accepted_range:
              min_value: 1
              max_value: 5
              inclusive: true
      - name: recipient_sector_rank
        description: "Ranking of this sector for the recipient (1 = highest need)"
        data_tests:
          - dbt_utils.accepted_range:
              min_value: 1
              max_value: 5
              inclusive: true
      - name: match_score
        description: "Match score (lower is better, sum of donor and recipient ranks)"
        data_tests:
          - dbt_utils.accepted_range:
              min_value: 2
              max_value: 10
              inclusive: true
      - name: collaboration_status
        description: "Status of collaboration (EXISTING or POTENTIAL)"
        data_tests:
          - accepted_values:
              values: ['EXISTING', 'POTENTIAL']
      - name: match_priority
        description: "Priority level of the match"
        data_tests:
          - accepted_values:
              values: ['HIGH_PRIORITY', 'MEDIUM_PRIORITY', 'LOW_PRIORITY']
      - name: potential_impact_score
        description: "Calculated potential impact score"
        data_tests:
          - dbt_utils.accepted_range:
              min_value: 0
              inclusive: true
```

</details>

```bash
dbt test
```
위의 명령어로 데이터에 대한 처리가 제대로 되었는지 검증할 수 있습니다.


## 아키텍처 및 주요 결정사항

![](docs/images/architecture.png)

**1. 데이터 준비 및 전처리 단계**
DBT -> DataLake (DuckDB)

UNDP의 원시 기후 재정 데이터가 DuckDB 데이터레이크에 저장됩니다
dbt(Data Build Tool)가 데이터 정규화 및 클렌징을 수행합니다
분석에 적합한 형태로 데이터를 변환하고 나서, `MotherDuck`에 저장합니다.

**2. 웹 애플리케이션 레이어 (Docker Container)**

- 프론트엔드: React + TypeScript

사용자가 데이터셋과 머신러닝 모델을 선택할 수 있는 인터페이스 제공
실시간으로 훈련 진행 상황과 결과를 모니터링

- 백엔드: Phoenix Framework + Ecto (Database Wrapper)

Inertia.js 를 이용하여 프론트엔드와 통신
Ecto를 통해 PostgreSQL 데이터베이스와 상호작용
사용자 요청을 처리하고 비즈니스 로직 수행

- 데이터베이스: PostgreSQL

사용자 정보, 프로젝트 메타데이터, 모델 훈련 결과 저장
애플리케이션의 영구 저장소 역할

**3. 머신러닝 처리 단계**

Oban (Job Scheduling)

사용자가 모델 훈련을 요청하면 Oban이 백그라운드 작업으로 스케줄링
여러 ML 훈련 작업을 큐에서 관리하고 순차적으로 처리

Scikit-learn (ML Training Jobs)

실제 머신러닝 모델 훈련 수행
다양한 알고리즘(Random Forest, SVM, Neural Networks 등) 지원
모델 훈련 및 성능 지표 나타냄

**4. AI 기반 분석 및 보고**
Gemini LLM

훈련된 모델의 결과를 해석하고 분석
그린워싱 패턴을 식별하고 자연어로 보고서 생성
사용자가 이해하기 쉬운 형태로 인사이트 제공

**5. 결과 피드백 루프**

훈련 완료된 모델의 성능과 예측 결과가 PostgreSQL에 저장
Phoenix 백엔드를 통해 프론트엔드로 실시간 업데이트
사용자는 여러 모델의 성능을 비교하고 최적의 모델 선택 가능

# 향후 개선 및 확장 가능성

### 컬럼 메타데이터 개선
현재 시스템의 주요 한계점은 학습에 사용되는 컬럼에 대한 데이터 정보가 부족하다는 것입니다. 이를 해결하기 위해 다음과 같은 개선사항을 계획하고 있습니다:

- **상세한 컬럼 설명**: 각 데이터 컬럼의 의미, 단위, 범위, 데이터 소스에 대한 완전한 메타데이터 제공
- **데이터 품질 지표**: 결측치 비율, 이상치 탐지, 데이터 일관성 검증 결과 표시
- **컬럼 간 상관관계 분석**: 변수 간의 관계성과 다중공선성 문제 사전 탐지
- **도메인 지식 통합**: UNDP 전문가의 도메인 지식을 활용한 컬럼별 중요도 및 해석 가이드

## 사용자와 데이터 사이언티스트 인터페이스 분리

- 인터랙티브 데이터 시각화 및 통계 분석
- 피처 엔지니어링을 위한 시각적 워크플로우 빌더
- 데이터 변환 및 정제 작업을 위한 SQL/Python 에디터

#### 모델 개발 환경
- 하이퍼파라미터 튜닝을 위한 실험 관리 시스템
- 모델 성능 비교를 위한 A/B 테스트 프레임워크
- 커스텀 모델 업로드 및 통합 기능

#### 데이터 검증 도구
- 학습 데이터의 품질과 적합성 자동 검증
- 편향성 및 공정성 분석 도구
- 데이터 드리프트 감지 및 모니터링

### 일반 사용자 (End User) 기능

#### 간소화된 분석 인터페이스
- 사전 정의된 분석 템플릿과 워크플로우
- 드래그 앤 드롭 방식의 직관적인 데이터 선택
- 원클릭 분석 실행 및 결과 확인

#### 가이드 기반 분석
- 단계별 분석 가이드 및 도움말
- 컨텍스트 기반 추천 시스템
- 자동화된 인사이트 생성 및 해석

#### 결과 해석 및 설명
- 모델 예측 결과에 대한 자연어 설명 생성
- 그린워싱 패턴 탐지 시 구체적인 근거와 설명 제공
- SHAP, LIME 등 설명가능 AI 기법과 LLM 해석의 통합

#### 대화형 분석 인터페이스
- 자연어로 질문하고 답변받는 ChatGPT 스타일의 분석 도구
- "왜 이 프로젝트가 그린워싱으로 분류되었나요?"와 같은 질문에 대한 상세한 답변
- 분석 결과에 대한 추가 질문과 심화 분석 요청 처리

## 향상된 보고서 및 시각화 기능

### 동적 보고서 생성
- **자동 내러티브 생성**: LLM을 활용한 분석 결과의 스토리텔링

## 기술적 확장성

현재 시스템의 핵심 한계점인 데이터 정보 부족과 사용자 인터페이스 개선을 통해 보다 전문적이고 사용자 친화적인 그린워싱 탐지 플랫폼으로 발전시킬 예정입니다.
