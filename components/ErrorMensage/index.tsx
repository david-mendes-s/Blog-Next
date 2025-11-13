"use client";

type ErrorMensageProps = {
  title: string;
  message: string;
  content: React.ReactNode;
};

export default function ErrorMensage({
  title,
  message,
  content,
}: ErrorMensageProps) {
  return (
    <>
      <title>{title}</title>
      <div className="height-full flex flex-col items-center justify-center bg-slate-900 p-20 rounded-4xl">
        <h1 className="text-4xl font-bold text-white  mb-2.5">{message}</h1>
        <div className="text-white">{content}</div>
      </div>
    </>
  );
}
