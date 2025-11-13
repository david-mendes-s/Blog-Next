"use server";

import { updateTag } from "next/cache";

export default async function RevalidationsActionsForTags() {
  console.log("Revalidando componentes com tags específicas...");

  // Revalidar componentes marcados com a tag 'exemplo-tag'
  updateTag("exemplo-tag");
}

/* 
  Revalidação por demanda com tags em Next.js usando actions.

  TODO: Criar uma action que revalida o cache de componentes marcados com tags específicas.

*/
