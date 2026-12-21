export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 기존 집계와 분리됩니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로. 없으면 이름 첫 글자를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 실제 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "노광현",
  bio: "제 2의 인생을 꿈꾸는 자",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "blog", title: "블로그", url: "https://example.com/" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com/" },
  ],
};
