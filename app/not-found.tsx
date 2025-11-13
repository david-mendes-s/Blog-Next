import ErrorMensage from "@/components/ErrorMensage";

export default function NotFoundPage() {
  return (
    <ErrorMensage
      title="Página não Encontrada"
      message="404 - Página Não Encontrada"
      content="Desculpe, a página que você está procurando não existe."
    />
  );
}
