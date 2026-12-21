// Windows 앱 제어 정책이 SWC 네이티브 바이너리(.node)를 차단하는 PC용 설정입니다.
//
// Next.js는 node_modules의 @next/swc-wasm-nodejs를 제대로 찾지 못하고
// (Windows에서 패키지 이름을 현재 폴더 기준 경로로 해석),
// node_modules/next/wasm/ 에 내려받으려다 npm 실행에 실패합니다.
// 그래서 설치된 WASM 패키지를 Next.js가 찾는 위치에 복사해 둡니다.
import { cpSync, existsSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);

let source;
try {
  source = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
} catch {
  console.log("[setup-swc-wasm] @next/swc-wasm-nodejs가 없어 건너뜁니다.");
  process.exit(0);
}

const nextDir = dirname(require.resolve("next/package.json"));
const target = join(nextDir, "wasm", "@next", "swc-wasm-nodejs");

if (existsSync(target)) rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });
console.log(`[setup-swc-wasm] ${target} 에 복사했습니다.`);
