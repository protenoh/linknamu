import type { NextConfig } from "next";

// 이 PC에서는 Windows 앱 제어 정책이 SWC 네이티브 바이너리를 차단하므로
// WASM 바인딩(@next/swc-wasm-nodejs)과 webpack(--webpack)으로 빌드합니다.
// WASM 바인딩은 Turbopack을 지원하지 않습니다.
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 프로필 사진 플레이스홀더 이미지
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};

export default nextConfig;
