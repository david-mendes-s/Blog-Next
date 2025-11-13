import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

type PostCoverImageProps = {
  imagesProps: React.ComponentProps<typeof Image>;
  linkProps: React.ComponentProps<typeof Link>;
};

export default function PostCoverImage(props: PostCoverImageProps) {
  return (
    <Link
      href={props.linkProps.href}
      className={clsx(
        "w-full overflow-hidden rounded-lg block",
        props.linkProps.className,
      )}
    >
      <Image
        {...props.imagesProps}
        alt={props.imagesProps.alt}
        className={clsx(
          "group-hover:scale-110 transition-all duration-300 w-full h-full object-cover",
          props.imagesProps.className,
        )}
      />
    </Link>
  );
}
