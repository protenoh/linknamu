"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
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

export default function LinkList({ links }: Props) {
  // 서버에서 받기 전에는 모두 0회로 표시합니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Record<string, number> } | null) => {
        // 받는 동안 이미 누른 클릭이 있으면 그만큼은 유지합니다.
        if (data?.counts) {
          setCounts((prev) => {
            const next = { ...data.counts };
            for (const [id, n] of Object.entries(prev)) {
              next[id] = (next[id] ?? 0) + n;
            }
            return next;
          });
        }
      })
      .catch(() => {
        // 불러오지 못하면 0회 표시를 유지합니다.
      });
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    trackClick(id);
    // 서버 응답을 기다리지 않고 화면의 숫자를 바로 1 올립니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-10 flex flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
