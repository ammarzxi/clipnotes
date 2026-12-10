
"use client"

import { MoreHorizontal, Folder } from "lucide-react";
import SearchBar from "./SearchBar";
import FilterTabs from "./FilerTabs";
import { useState } from "react";
import useLibraryActions, { filteredItems } from "@/app/library/utils";

export default function VideosGrid({ videos = [], collections = [] }) {
    const [search, setSearch] = useState("");
    const [tab, setTab] = useState("All");

    const filteredVideos = filteredItems(search, tab, videos, collections);
    const { handleWatch, handleCollection } = useLibraryActions();

    return (
        <section className="w-full px-8 py-10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-7">
                    <h2 className="text-xl font-semibold tracking-tight">
                        {tab === "Collections" ? "Your Collections" : "All videos"}
                    </h2>
                    <p className="text-sm text-[var(--muted)] mt-1">
                        {tab === "Collections"
                            ? "Browse and organize your videos by collection."
                            : "Browse and revisit everything in your library."}
                    </p>
                </div>

                {videos.length === 0 && collections.length === 0 ? (
                    <p className="text-sm text-[var(--muted)]">
                        No saved videos yet.
                    </p>
                ) : (
                    <>
                        <div className="space-y-4 mb-7">
                            <SearchBar
                                value={search}
                                onChange={setSearch}
                            />

                            <FilterTabs
                                activeTab={tab}
                                onChange={setTab}
                            />
                        </div>

                        {filteredVideos.length > 0 ? (
                            tab === "Collections" ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {filteredVideos.map((collection) => (
                                        <div
                                            key={collection.id}
                                            onClick={() => handleCollection(collection.id)}
                                            className="group cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--glass)] p-5 transition-colors hover:bg-[var(--glass-hover)]"
                                        >
                                            <Folder
                                                size={20}
                                                className="text-[var(--muted)] mb-4"
                                            />

                                            <h3 className="text-sm font-medium truncate">
                                                {collection.title}
                                            </h3>

                                            <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2">
                                                {collection.description || "No description"}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {filteredVideos.map((video) => (
                                        <div
                                            onClick={() => handleWatch(video.id)}
                                            key={video.id}
                                            className="group min-w-0 cursor-pointer rounded-xl p-2 -m-2 transition-all duration-200 hover:-translate-y-1 hover:bg-[var(--glass-hover)]"
                                        >
                                            <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--glass)] border border-[var(--border)]">
                                                <img
                                                    src={video.thumbnail_url}
                                                    alt={video.title}
                                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>

                                            <div className="flex items-start justify-between gap-3 mt-3">
                                                <div className="min-w-0">
                                                    <h3 className="text-sm font-medium leading-5 line-clamp-2">
                                                        {video.title}
                                                    </h3>

                                                    <p className="text-xs text-[var(--muted)] mt-2 truncate">
                                                        {video.channel_title}
                                                    </p>
                                                </div>

                                                <button className="shrink-0 p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--glass-hover)] transition-colors">
                                                    <MoreHorizontal size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )
                        ) : (
                            <p className="text-sm text-[var(--muted)]">
                                {tab === "Collections"
                                    ? "No collections found."
                                    : "No videos found."}
                            </p>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
