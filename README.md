# toss-spot-diff

틀린그림찾기 MVP 프로젝트입니다. 이제 Toss 전용 앱과 Microsoft Store 전용 앱을 같은 게임 코어 위에서 따로 관리합니다.

## 폴더 구조

- `apps/toss`: Apps in Toss 전용 진입점, `granite.config.ts`, AIT 빌드 산출물
- `apps/microsoft`: Microsoft Store/PWA 전용 진입점, manifest, 스토어 제출 리소스
- `packages/game-core`: 공통 게임 화면, 레벨 데이터, 정답 좌표, 이미지 리소스
- `docs`: 제작 과정, 좌표 QA, 이미지 자동화, 플랫폼별 제출 문서

## 문서

게임을 수정하거나 새 레벨을 만들기 전에 아래 문서를 먼저 확인하세요.

- [CURRENT.md](./worklog/CURRENT.md): 다음 작업을 이어갈 때 가장 먼저 읽을 최신 상태 기록
- [GAME_BUILD_PROCESS.md](./docs/GAME_BUILD_PROCESS.md): 게임 제작 과정, QA 순서, 빌드 흐름
- [DIFFERENCE_GAME_NOTES.md](./docs/DIFFERENCE_GAME_NOTES.md): 정답 좌표 규칙, 현재 레벨 정답, 좌표 검수 체크리스트
- [IMAGE_AUTOMATION_PLAN.md](./docs/IMAGE_AUTOMATION_PLAN.md): 주제 기반 이미지 생성, 정답 데이터 생성, 게임 업데이트 자동화 계획
- [toss-release.md](./docs/platforms/toss-release.md): Toss 전용 빌드/배포 체크리스트
- [microsoft-store-release.md](./docs/platforms/microsoft-store-release.md): Microsoft Store 제출 준비 체크리스트
- [rating-evidence-checklist.md](./docs/platforms/rating-evidence-checklist.md): 이용자 등급 증빙 수집 체크리스트

특히 정답 위치를 수정할 때는 반드시 `DIFFERENCE_GAME_NOTES.md`의 좌표 규칙을 따릅니다.

## 시작하기

```bash
npm run dev
```

Toss 전용 앱을 직접 실행하려면 `npm run dev:toss`, Microsoft 전용 앱을 실행하려면 `npm run dev:ms`를 사용하세요.

## 배포하기

- 앱인토스 배포 API 키는 [앱인토스 콘솔](https://apps-in-toss.toss.im/) > 워크스페이스 > API 키 > 콘솔 API 키 에서 발급받을 수 있어요.

```bash
npm run build
npm run deploy
```

`npm run build`는 기존 습관을 유지하기 위해 Toss 빌드로 연결되어 있습니다. Microsoft Store용 웹 빌드는 `npm run build:ms`를 사용하세요.
업로드 전에는 `정답보기`로 모든 정답 위치가 실제 변경 지점 위에 있는지 확인하세요.

## 유용한 링크

- [앱인토스 콘솔](https://apps-in-toss.toss.im/)
- [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/)
- [앱인토스 개발자 커뮤니티](https://techchat-apps-in-toss.toss.im/)

AI를 사용하시는 경우 [여기](https://developers-apps-in-toss.toss.im/development/llms.html)를 확인해보세요.
