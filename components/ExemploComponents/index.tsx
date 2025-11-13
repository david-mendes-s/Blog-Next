import { cacheLife, cacheTag } from "next/cache";

export default async function ComponentExemplo() {
  /* 
    "use cache";
  cacheLife({
    expire: 60, // segundos
  });
    const piada = await fetch(
    "https://geek-jokes.sameerkumar.website/api?format=json",
    {
      next: { tags: ["exemplo-tag"] },
    },
  ); */
  "use cache";
  cacheLife("minutes");
  cacheTag("exemplo-tag");
  const piada = await fetch(
    "https://geek-jokes.sameerkumar.website/api?format=json",
  );

  const piadaJson = await piada.json();

  return (
    <div>
      <h2>Componente Exemplo</h2>
      <p>piada: {piadaJson.joke}</p>
    </div>
  );
}
