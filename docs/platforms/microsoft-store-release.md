# Microsoft Store Release Checklist

Microsoft Store 전용 버전은 `apps/microsoft`에서 관리합니다. 현재는 같은 게임 코어를 사용하는 Vite/PWA 앱으로 시작하고, Store 제출 단계에서 필요하면 MSIX 또는 Electron 포장을 이 폴더 아래에 추가합니다.

## Commands

```bash
npm run dev:ms
npm run build:ms
```

## Files

- `apps/microsoft/index.html`: Microsoft/PWA 전용 HTML 진입점
- `apps/microsoft/public/manifest.json`: PWA manifest
- `apps/microsoft/public/store-assets`: Store 스크린샷, 아이콘, 제출용 이미지 보관 위치
- `apps/microsoft/src/main.tsx`: Toss provider 없이 실행되는 앱 진입점
- `packages/game-core`: 실제 게임 화면과 레벨 데이터

## Before Store Submission

1. `npm run dev:ms`로 게임이 브라우저에서 열리는지 확인합니다.
2. `정답보기`로 모든 정답 위치를 확인합니다.
3. `npm run build:ms`로 웹 빌드가 통과하는지 확인합니다.
4. Microsoft Partner Center용 스크린샷과 아이콘을 `apps/microsoft/public/store-assets`에 정리합니다.
5. Privacy policy URL, 게임 설명, 지원 연락처, IARC 설문 답변 메모를 준비합니다.
