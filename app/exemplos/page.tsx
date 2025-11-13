import RevalidationsActionsForTags from "@/actions/revalidationsActionsForTags";
import ComponentExemplo from "@/components/ExemploComponents";
import { Suspense } from "react";
// Esta função é um Server Component por padrão e pode ser assíncrona [1].

export default async function PageExemplo() {
  return (
    <div>
      <h1>Página Exemplo</h1>
      <Suspense fallback={<div>Carregando o componente exemplo...</div>}>
        <ComponentExemplo />
      </Suspense>

      <form action={RevalidationsActionsForTags}>
        <button
          className="bg-black text-white py-2 px-4 my-2 rounded-md cursor-pointer hover:bg-gray-800"
          type="submit"
        >
          Revalidar
        </button>
      </form>

      <p>Footer</p>
    </div>
  );
}
