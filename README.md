# 프로젝트 작업 기록 에이전트

## 프로젝트 소개 보고서

[**프로젝트 전체 소개 · 필요성, 모든 기능, 이용 사례, 설문조사**](https://jwoo-park.github.io/agentic-ai-challenge/) (GitHub Pages)

처음 보는 분은 소개 보고서부터 읽어 주세요. 외부 공개 조사와 자체 사용자 피드백 문항을 구분했으며, 실제 응답은 자동 수집하지 않습니다. [HTML 원본](index.html)

## 데모 페이지

창업대회를 준비하는 팀이 현장 시연을 영상에서 HTML로 바꾼 상황입니다. 하나의 변경이 계획과 기록에 어떻게 남는지 보고, 독립 평가 결과까지 확인할 수 있습니다.

1. **변경·재검증**에서 `첫 반영 → 재검증 후`를 눌러 누락된 심사용 영상 제출 작업이 복구되는 과정을 확인합니다. [재검증 시안](https://jwoo-park.github.io/agentic-ai-challenge/docs/v4/previews/project-change-revalidation.html)
2. **창업대회 준비**에서 `진행 → HTML 시연 준비`를 펼칩니다. 작업 로그에서 복구 근거를 열고, 상단의 산출물에서 공개 소개를 미리 봅니다. [프로젝트 상세 시안](https://jwoo-park.github.io/agentic-ai-challenge/docs/v5/previews/project-home-preview.html#contest)
3. 같은 화면에서 `독립 평가 → 예시 불러오기 → 자동 평가 시작`을 눌러 점수와 근거가 모이는 과정을 확인합니다. [저장된 AI 프리셋](https://jwoo-park.github.io/agentic-ai-challenge/docs/v5/previews/project-home-preview.html#presets)

시안은 준비된 프로젝트 기록과 예시 평가 결과로 동작합니다. 실제 파일 분석과 모델 호출은 기획 범위입니다. [전체 체험 안내](https://jwoo-park.github.io/agentic-ai-challenge/#demo) · [V5 데모 홈](https://jwoo-park.github.io/agentic-ai-challenge/docs/v5/previews/project-home-preview.html) · [HTML 원본](docs/v5/previews/project-home-preview.html)

**현재 버전 · v5 공모전 기획안**

프로젝트 계획을 잡고, 채팅 한 줄로 실제 작업과 산출물을 기록한다. 현재 계획의 어디까지 왔는지 확인하고, 프로젝트를 마치면 기록과 자료를 바탕으로 공개용 소개 페이지를 만든다.

[최신 v5 기획안](docs/v5/README.md) · [에이전트 동작과 검증 기준](docs/v5/workflow.md) · [클릭 시안](docs/v5/previews/project-home-preview.html)

## 버전별 수정 사항

| 버전 | 추가하거나 바꾼 내용 | 기획안과 시안 |
| --- | --- | --- |
| **v5** | 메인 화면에서 프로젝트 태그, 진행률과 작업 기록을 확인하고, 프로젝트 안에서 진행과 공개용 산출물을 열어본다. AI가 구성한 유형별 프리셋을 저장해 프로젝트에 연결한다. 제출본과 평가 기준을 한 번 넣으면 각 심사위원이 별도 세션에서 평가하고, 모두 끝나면 점수와 근거가 한 화면에 모인다. | [기획안](docs/v5/README.md) · [동작·검증 기준](docs/v5/workflow.md) · [클릭 시안](docs/v5/previews/project-home-preview.html) |
| **v4** | 프로젝트 창 하나에서 위부터 산출물·진행·로그를 본다. 산출물에 필요한 자료와 내용을 해당 할 일에 연결하고, 진행 화면에 **문제와 해결**을 따로 둔다. 한 번의 기록이나 변경 결정이 계획과 발표 자료에 미치는 영향을 찾고, 수정한 결과를 다시 확인하는 흐름을 구체화했다. | [기획안](docs/v4/README.md) · [동작·판정 기준](docs/v4/workflow.md) · [클릭 시안](docs/v4/previews/project-workflow-layers.html) |
| **v3** | 시작할 때 전체 계획을 만들고, 작업 기록을 현재 계획에 연결해 지금 위치와 남은 일을 보여준다. 여러 프로젝트를 종류별 블록으로 배치하고 목표일, 경과 주차, 남은 기간, 완료율, 직접 편집하는 태그를 추가했다. 진행 화면에서 현재 기획안 버전과 완료된 독립 평가의 점수·근거를 확인한다. 유형별 에이전트 프리셋에서 페르소나별 모델과 프롬프트를 저장한다. 구글 캘린더 연동을 계획 단계에 두고, **내 작업 방식**을 확장 기능으로 제안했다. | [기획안](docs/v3/README.md) · [판단·검증 기준](docs/v3/workflow.md) · [계획 시안](docs/v3/previews/parallel-project-plans.html) · [진행과 검토 시안](docs/v3/previews/project-progress-reviews.html) · [프리셋 시안](docs/v3/previews/project-agent-settings.html) |
| **v2** | 프로젝트별 작업 폴더를 지정하고, 최신 개요와 날짜별 로그를 나눴다. 자료를 유형별로 정리하며 삭제 전에 확인을 받는다. 공개 결과물은 프로젝트 소개 보고서로 범위를 좁히고, README 방식 편집과 공개 승인 화면을 구체화했다. | [기획안과 공개 화면](docs/v2/README.md) · [내부 작업 흐름과 시안](docs/v2/workspace.md) |
| **v1** | GitHub 커밋, 회의록, 실험 자료를 날짜별로 기록하고, 여러 날에 걸친 같은 작업을 연결했다. 팀 결과와 개인 기여를 구분해 프로젝트 소개와 CV 항목을 만드는 초기 흐름을 제안했다. | [기획안](docs/v1/README.md) · [흐름 시안](docs/competition-workflow-v1.png) |
