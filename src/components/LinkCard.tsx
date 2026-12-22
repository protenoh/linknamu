type Props = {
  title: string;
  /** 없으면 클릭해도 아무 동작도 하지 않는 카드로 표시합니다. */
  url?: string;
  count: number;
  onClick?: () => void;
};

// 글래스모피즘: 반투명 배경 + 배경 블러 + 밝은 테두리 + 부드러운 그림자
// 오른쪽 클릭 수가 제목과 겹치지 않도록 좌우 여백을 넉넉히 둡니다.
const baseClass =
  "relative block w-full rounded-2xl border border-(--card-border) bg-(--card) px-16 py-4 text-center text-[15px] font-semibold shadow-(--card-shadow) backdrop-blur-xl backdrop-saturate-150";

function ClickCount({ count }: { count: number }) {
  return (
    <span className="absolute top-1/2 right-5 -translate-y-1/2 text-xs font-medium tabular-nums text-muted">
      {count.toLocaleString("ko-KR")}회
    </span>
  );
}

export default function LinkCard({ title, url, count, onClick }: Props) {
  if (!url) {
    return (
      <div className={`${baseClass} cursor-default`}>
        {title}
        <ClickCount count={count} />
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`${baseClass} transition duration-200 ease-out hover:-translate-y-px hover:bg-(--card-hover) hover:shadow-(--card-shadow-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {title}
      <ClickCount count={count} />
    </a>
  );
}
