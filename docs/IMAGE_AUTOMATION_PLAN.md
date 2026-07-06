# Image Automation Plan

Toss 틀린그림찾기 게임에 새 이미지 세트를 반복적으로 추가하기 위한 자동화 설계 노트입니다.

현재 목표는 이미지 품질을 완성하는 것이 아니라, 주제를 입력하면 게임 업데이트와 배포까지 이어질 수 있는 반복 가능한 파이프라인을 먼저 만드는 것입니다.

## Target Flow

```text
주제 입력
-> 원본 이미지 10장 생성
-> 각 원본 이미지의 틀린그림 버전 생성
-> 차이점 좌표와 정답 메타데이터 생성
-> 게임 리소스와 레벨 데이터 업데이트
-> QA
-> 앱 빌드
-> 배포
```

## 1. Theme Input

처음에는 주제를 단순한 문자열로 받습니다.

예시:

- `여름 바닷가`
- `고양이 카페`
- `우주 정거장`
- `명절 시장`
- `놀이공원`

나중에는 주제를 카테고리, 난이도, 이미지 스타일, 금지 요소와 함께 확장할 수 있습니다.

```json
{
  "theme": "여름 바닷가",
  "style": "bright casual mobile game illustration",
  "count": 10,
  "differencesPerImage": 5
}
```

## 2. Original Image Generation

하나의 주제에서 서로 다른 장면 10개를 만듭니다.

예를 들어 주제가 `여름 바닷가`라면:

- 파라솔이 있는 해변
- 아이스크림 가게
- 서핑보드 대여소
- 해변 카페
- 모래성 만드는 장면
- 튜브와 물놀이 장면
- 해변 산책로
- 야자수 그늘
- 바닷가 피크닉
- 노을이 지는 해변

초기 MVP에서는 이미지 10장을 한 번에 완성하려고 하기보다, 먼저 1장 생성부터 끝까지 자동화한 뒤 10장으로 확장합니다.

## 3. Difference Image Generation

틀린그림찾기에서는 두 이미지가 거의 같아야 하므로, 새 이미지를 다시 생성하는 방식보다 원본 이미지를 기반으로 부분 수정하는 방식이 더 안정적입니다.

좋은 차이점:

- 색상 변경
- 작은 오브젝트 추가
- 작은 오브젝트 제거
- 오브젝트 크기 변경
- 간단한 위치 변경
- 표정, 문양, 글자 같은 명확한 요소 변경

피해야 할 차이점:

- 전체 구도 변경
- 배경 질감이 많이 바뀌는 변경
- 너무 작은 픽셀 단위 변경
- 좌표를 찍기 어려운 넓고 애매한 변경
- AI 재생성 때문에 원본 전체가 미묘하게 달라지는 변경

## 4. Answer Metadata

게임에 넣으려면 이미지 파일뿐 아니라 정답 좌표가 필요합니다.

각 레벨은 이미지 쌍과 차이점 목록을 함께 가져야 합니다.

```json
{
  "id": "summer_beach_01",
  "theme": "summer_beach",
  "originalImage": "/levels/summer_beach_01/original.png",
  "modifiedImage": "/levels/summer_beach_01/modified.png",
  "differences": [
    {
      "id": "umbrella_color",
      "x": 320,
      "y": 180,
      "radius": 35,
      "description": "파라솔 색상이 파란색에서 빨간색으로 변경됨"
    }
  ]
}
```

현재 게임은 이미지 기반 레벨의 픽셀 좌표를 사용합니다. 새 레벨도 원본 이미지 좌표계를 기준으로 저장하고, 화면 비율 변환은 공통 렌더링 코드가 맡습니다.

## 5. Game Update

자동화 스크립트가 해야 할 일:

1. 주제별 폴더를 만듭니다.
2. 원본 이미지와 수정 이미지를 저장합니다.
3. 레벨 JSON을 생성합니다.
4. 기존 게임 데이터에 새 레벨을 등록합니다.
5. 앱에서 새 레벨 목록을 읽을 수 있게 합니다.

예상 폴더 구조:

```text
public/
  levels/
    summer_beach_01/
      original.png
      modified.png
      metadata.json
    summer_beach_02/
      original.png
      modified.png
      metadata.json
src/
  data/
    levels.json
```

## 6. QA

처음부터 완전 자동 QA를 목표로 잡기보다, 반자동 QA를 먼저 둡니다.

MVP QA 흐름:

1. 생성된 레벨을 로컬 앱에서 엽니다.
2. 정답 보기 모드로 모든 좌표를 표시합니다.
3. 정답 원이 실제 차이점 위에 있는지 확인합니다.
4. 모든 정답을 직접 탭해서 점수가 올라가는지 확인합니다.
5. 문제 없는 레벨만 배포 대상에 포함합니다.

나중에 자동화할 수 있는 QA:

- 이미지 파일 존재 여부 검사
- JSON 스키마 검사
- 좌표가 이미지 범위 안에 있는지 검사
- 정답 반경이 너무 작거나 큰지 검사
- 정답끼리 너무 가까운지 검사
- 빌드 성공 여부 검사

## 7. Build And Deploy

게임 데이터 업데이트 후 기존 배포 흐름을 그대로 사용합니다.

```bash
npm run lint
npm run build:toss
npm run build:ms
```

`npm run build:toss`는 Toss 콘솔 업로드용 `.ait` 파일을 생성하고, `npm run build:ms`는 Microsoft Store 포장 전 확인할 웹 빌드를 생성합니다.

## MVP Scope

처음 만들 자동화는 작게 시작합니다.

1. 주제 1개를 입력합니다.
2. 원본 이미지 1장을 생성합니다.
3. 수정 이미지 1장을 생성합니다.
4. 차이점 3개에서 5개를 만듭니다.
5. 정답 좌표는 사람이 확인해서 보정할 수 있게 합니다.
6. 레벨 JSON을 생성합니다.
7. 게임에서 해당 레벨을 불러옵니다.
8. `npm run lint`, `npm run build:toss`, `npm run build:ms`까지 확인합니다.

이 흐름이 안정되면 이미지 수를 10장으로 늘리고, 여러 주제를 배치 생성하도록 확장합니다.

## Open Questions

- 이미지 생성 API는 무엇을 사용할 것인가?
- 원본 이미지와 수정 이미지를 같은 스타일로 안정적으로 유지할 수 있는가?
- 차이점 좌표를 AI가 직접 제안하게 할 것인가, 사람이 검수하게 할 것인가?
- 여러 이미지 기반 레벨을 어떤 데이터 파일에서 선택할 것인가?
- 배포는 수동 업로드를 유지할 것인가, `npm run deploy`까지 자동화할 것인가?

## Recommended Next Step

다음 작업은 바로 전체 자동화를 만들기보다, 이미지 기반 레벨 1개를 수동 데이터로 먼저 게임에 연결하는 것입니다.

그 다음 순서:

1. `packages/game-core/src/levels/...` 구조 추가
2. 이미지 기반 레벨 JSON 타입 정의
3. 여러 이미지 레벨을 함께 렌더링하도록 앱 수정
4. 레벨 데이터 생성 스크립트 추가
5. 이미지 생성 API 연결
6. 10장 배치 생성으로 확장

## Current MVP Implementation

`beach_01` 레벨은 이미지 기반 레벨 1개를 게임에 연결한 첫 MVP입니다.

- 원본 이미지: `packages/game-core/src/levels/beach_01/original.png`
- 수정 이미지: `packages/game-core/src/levels/beach_01/modified.png`
- 레벨 메타데이터: `packages/game-core/src/levels/beach_01/metadata.json`
- 게임 연결 코드: `packages/game-core/src/SpotDiffGame.tsx`
- 수정본 생성 코드: `scripts/create_beach_modified.py`
- 정답 좌표: 1024x1536 원본 이미지 픽셀 좌표 기준

아직 남은 자동화 작업은 여러 레벨을 `src/data/levels.json` 같은 데이터 파일에서 읽도록 분리하고, 주제 입력부터 수정본 생성까지 범용 스크립트로 확장하는 것입니다.
