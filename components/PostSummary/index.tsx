import DateTime from "../DateTime";
import PostHeading from "../PostHeading";

type PostSummaryProps = {
  headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  createdAt: string;
  linkPost: string;
  title: string;
  excerpt: string;
};

export function PostSummary({
  createdAt,
  linkPost,
  title,
  excerpt,
  headingLevel,
}: PostSummaryProps) {
  return (
    <>
      <DateTime
        className="text-slate-600 text-sm mt-4 mb-2 block"
        date={createdAt}
      />

      <PostHeading url={linkPost} as={headingLevel || "h2"}>
        {title}
      </PostHeading>

      <p>{excerpt}</p>
    </>
  );
}
