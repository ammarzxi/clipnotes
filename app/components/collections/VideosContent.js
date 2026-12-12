"use client";

import { useState } from "react";
import CollectionToolbar from "./CollectionToolbar";
import CollectionVideos from "./CollectionVideos";
import VideosModal from "./VideosModal";
import { addVideos } from "@/app/collections/actions";

export default function VideosContent({ videos = [], allVideos, collectionId }) {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <CollectionToolbar
        search={search}
        setSearch={setSearch}
        videoCount={videos.length}
        onAddVideos={() => setIsModalOpen(true)}
      />

      <VideosModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} videos={allVideos} onAdd={addVideos} collectionId={collectionId} collectionVideo={videos} />
      <CollectionVideos videos={filteredVideos} />
    </>
  );
}