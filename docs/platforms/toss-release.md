# Toss Release Checklist

Toss 전용 버전은 `apps/toss`에서 관리합니다.

## Commands

```bash
npm run dev:toss
npm run build:toss
npm run deploy:toss
```

`npm run build`와 `npm run deploy`도 Toss 버전을 가리키도록 유지합니다.

## Files

- `apps/toss/granite.config.ts`: Toss 앱 이름, 브랜드, 권한, AIT 빌드 설정
- `apps/toss/src/main.tsx`: Toss TDS provider를 포함한 앱 진입점
- `apps/toss/public`: Toss 전용 공개 리소스
- `packages/game-core`: 실제 게임 화면과 레벨 데이터

## Before Upload

1. `정답보기`로 모든 정답 위치를 확인합니다.
2. 오른쪽 이미지의 모든 차이를 한 번씩 탭해서 점수가 증가하는지 확인합니다.
3. `npm run lint`를 실행합니다.
4. `npm run build:toss`를 실행합니다.
5. 생성된 `.ait` 파일만 Toss 콘솔에 업로드합니다.
