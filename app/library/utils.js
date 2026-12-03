"use client";

import { useRouter } from "next/navigation";

export default function completeImport() {
    const router = useRouter();

    function refresh() {
        router.refresh();
    }

    return refresh
}

export function filteredItems(input, tab, videos) {
    const search = input.toLowerCase();

    const filteredSearch = videos.filter((video) => {
        return (video.title.toLowerCase().includes(search) || video.channel_title.toLowerCase().includes(search))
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