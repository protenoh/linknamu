"use client";

type Props = {
  id: string;
  title: string;
  url: string;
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

export default function LinkCard({ id, title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(id)}
      className="block w-full rounded-2xl border border-foreground/15 bg-background px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-md active:translate-y-0"
    >
      {title}
    </a>
  );
}
