import clsx from "clsx";
import Link from "next/link";

type PostHeadingProps = {
  children: React.ReactNode;
  url: string;
  as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

export default function PostHeading({
  children,
  url,
  as: Title,
}: PostHeadingProps) {
  const headingClassMap = {
    h1: "text-2xl/tight font-extrabold sm:text-4xl mb-4",
    h2: "text-2xl/tight font-bold sm:text-2xl mb-4",
    h3: "text-lg/tight font-bold sm:text-2xl mb-4",
    h4: "text-base/tight font-bold sm:text-xl mb-4",
    h5: "text-sm/tight font-bold sm:text-lg mb-4",
    h6: "text-xs/tight font-bold sm:text-base mb-4",
  };

  return (
    <Title className={clsx(headingClassMap[Title])}>
      <Link href={url}>{children}</Link>
    </Title>
  );
}
