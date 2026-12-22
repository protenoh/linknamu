import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

const avatarClass =
  "h-28 w-28 rounded-full ring-4 ring-(--avatar-ring) shadow-(--avatar-shadow) sm:h-32 sm:w-32";

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className={`${avatarClass} object-cover`}
        />
      ) : (
        <div
          aria-hidden
          className={`${avatarClass} flex items-center justify-center bg-(--card) text-4xl font-semibold`}
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
