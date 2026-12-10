"use client";

import { useRouter } from "next/navigation";

export default function useLibraryActions() {
    const router = useRouter();

    function refresh() {
        router.refresh();
    }

    
    function handleWatch(videoId) {
        router.push(`/watch/${videoId}`)
    }
    function handleCollection(collectionId) {
    router.push(`/collections/${collectionId}`);
}
    return { handleWatch, refresh, handleCollection }

}

export function filteredItems(input, tab, videos, collections) {
    const search = input.toLowerCase();

    if (tab === "Collections") {
        return collections.filter((collection) => {
            return (
                collection.title.toLowerCase().includes(search) ||
                (collection.description || "").toLowerCase().includes(search)
            );
        });
    }

    const filteredSearch = videos.filter((video) => {
        return (
            video.title.toLowerCase().includes(search) ||
            video.channel_title.toLowerCase().includes(search)
        );
    });

    if (tab === "All") {
        return filteredSearch;
    } else if (tab === "Recent") {
        return [...filteredSearch].sort((a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        );
    } else if (tab === "Oldest") {
        return [...filteredSearch].sort((a, b) =>
            new Date(a.created_at) - new Date(b.created_at)
        );
    } else if (tab === "Recently Updated") {
        return [...filteredSearch].sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        );
    }

    return filteredSearch;
}