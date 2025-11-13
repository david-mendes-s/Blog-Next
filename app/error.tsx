"use client";
import ErrorMensage from "@/components/ErrorMensage";
import { useEffect } from "react";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    /* console.error(error); */
  }, [error]);

  return (
    <ErrorMensage
      title="Erro Interno de Servidor"
      message="Error Interno 501"
      content="Ops! Algo deu errado. Tente novamente."
    />
  );
}
