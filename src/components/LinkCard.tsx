"use client";

type Props = {
  id: string;
  title: string;
  /** 없으면 클릭해도 아무 동작도 하지 않는 카드로 표시합니다. */
  url?: string;
};

function trackClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // sendBeacon은 페이지를 떠나는 중에도 요청이 전송되도록 보장합니다.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      "/api/clicks",
      new Blob([body], { type: "application/json" }),
    );
  } else {
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  }
}

// 글래스모피즘: 반투명 배경 + 배경 블러 + 밝은 테두리 + 부드러운 그림자
const baseClass =
  "block w-full rounded-2xl border border-(--card-border) bg-(--card) px-5 py-4 text-center text-[15px] font-semibold shadow-(--card-shadow) backdrop-blur-xl backdrop-saturate-150";

export default function LinkCard({ id, title, url }: Props) {
  if (!url) {
    return <div className={`${baseClass} cursor-default`}>{title}</div>;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(id)}
      className={`${baseClass} transition duration-200 ease-out hover:-translate-y-px hover:bg-(--card-hover) hover:shadow-(--card-shadow-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {title}
    </a>
  );
}
