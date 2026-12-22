export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 기존 집계와 분리됩니다) */
  id: string;
  title: string;
  /** 없으면 클릭해도 아무 동작도 하지 않는 카드로 표시됩니다. */
  url?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 또는 외부 이미지 URL. 없으면 이름 첫 글자를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 실제 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "노광현",
  bio: "제 2의 인생을 꿈꾸는 자",
  // public/profile.jpg에서 얼굴 부분만 320x320으로 잘라낸 이미지 (표시 크기 160px의 2배)
  image: "/profile-avatar.jpg",
  links: [
    { id: "github", title: "💻 깃허브", url: "https://github.com/protenoh" },
    { id: "instagram", title: "📷 인스타그램", url: "https://www.instagram.com/kwanghyun.noh2026/" },
    {
      id: "email",
      title: "✉️ 이메일",
      // 이메일 주소 공개를 보류하기 위해 링크를 꺼 두었습니다. 다시 켜려면 아래 주석을 해제하세요.
      // url: "mailto:kwanghyun.noh@gmail.com",
    },
  ],
};
