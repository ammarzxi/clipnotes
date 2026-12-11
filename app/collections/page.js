import CollectionContent from "../components/collections/CollectionContent";

import { createClient } from "../lib/server";
import { getAllCollections, createCollection } from "./actions";

export default async function Collections() {
  const supabase = await createClient();

  const { data: { user }, } = await supabase.auth.getUser();

  if (!user) return null;

  const collections = await getAllCollections(supabase, user.id);

  return (
    <main>
      <CollectionContent collections={collections} onCreate={createCollection} />
    </main>
  );
}
