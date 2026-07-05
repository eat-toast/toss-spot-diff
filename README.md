# toss-spot-diff

Apps in Toss 틀린그림찾기 MVP 프로젝트입니다.

## 문서

게임을 수정하거나 새 레벨을 만들기 전에 아래 문서를 먼저 확인하세요.

- [GAME_BUILD_PROCESS.md](./GAME_BUILD_PROCESS.md): 게임 제작 과정, QA 순서, 빌드 흐름
- [DIFFERENCE_GAME_NOTES.md](./DIFFERENCE_GAME_NOTES.md): 정답 좌표 규칙, 현재 레벨 정답, 좌표 검수 체크리스트
- [IMAGE_AUTOMATION_PLAN.md](./IMAGE_AUTOMATION_PLAN.md): 주제 기반 이미지 생성, 정답 데이터 생성, 게임 업데이트 자동화 계획

특히 정답 위치를 수정할 때는 반드시 `DIFFERENCE_GAME_NOTES.md`의 SVG 좌표 규칙을 따릅니다.

## 시작하기

```bash
npm run dev
```

## 배포하기

- 앱인토스 배포 API 키는 [앱인토스 콘솔](https://apps-in-toss.toss.im/) > 워크스페이스 > API 키 > 콘솔 API 키 에서 발급받을 수 있어요.

```bash
npm run build
npm run deploy
```

`npm run build`를 실행하면 Toss 콘솔 업로드용 `toss-spot-diff.ait` 파일이 생성됩니다.
업로드 전에는 `정답보기`로 모든 정답 위치가 실제 변경 지점 위에 있는지 확인하세요.

## 유용한 링크

- [앱인토스 콘솔](https://apps-in-toss.toss.im/)
- [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/)
- [앱인토스 개발자 커뮤니티](https://techchat-apps-in-toss.toss.im/)

AI를 사용하시는 경우 [여기](https://developers-apps-in-toss.toss.im/development/llms.html)를 확인해보세요.
