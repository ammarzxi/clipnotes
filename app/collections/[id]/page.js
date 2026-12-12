import { createClient } from "../../lib/server";
import { notFound } from "next/navigation";

import { getCollection } from "../actions";

import CollectionHeader from "@/app/components/collections/CollectionHeader";
import VideosContent from "@/app/components/collections/VideosContent";
import { getAllVideos } from "@/app/library/actions";

export default async function CollectionPage({ params }) {
  const { id } = await params;

  const supabase = await createClient();

  const { data: { user }, } = await supabase.auth.getUser();

  if (!user) return null;

  let collection;

  try {
    collection = await getCollection(supabase, user.id, id);
  } catch {
    notFound();
  }

  const allVideos = await getAllVideos(supabase, user.id);
  return (
    <main className="w-full">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <CollectionHeader collection={collection} />

        <VideosContent videos={collection.videos} allVideos={allVideos} collectionId={collection.id} />

      </div>
    </main>
  );
}