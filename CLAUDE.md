# 링크나무 (Link in Bio 서비스)

## 프로젝트 개요

Linktree처럼 내 모든 링크를 한 페이지에 모아 두고 하나의 URL로 공유할 수 있는 서비스 입니다. 

## 기술 스택
- Next.js 16 (App Router)
- Tailwind CSS
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)

## 주요 기능 
- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록
- 링크 클릭 수 집계

## 코드 규칙
- TypeScript 사용
- 컴포넌트는 src/components/ 아래에 작성
- 환경 변수는 .env.local에 저장 (절대 커밋하지 않음)
- 모바일 우선 반응형 디자인
## 빌드 환경 메모
- 이 PC는 Windows 앱 제어 정책이 SWC 네이티브 바이너리를 차단하므로 WASM 컴파일러(`@next/swc-wasm-nodejs`)를 사용
- WASM은 Turbopack을 지원하지 않아 `dev`/`build`는 `--webpack`, Tailwind는 `@tailwindcss/postcss`로 처리
- `postinstall`(scripts/setup-swc-wasm.mjs)이 WASM 패키지를 Next.js가 찾는 `node_modules/next/wasm/`에 복사함
