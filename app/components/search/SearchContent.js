
"use client";

import { useState } from "react";
import { searchContent } from "@/app/search/actions";
import SearchBar from "./SearchBar";
import VideoResults from "./VideoResults";
import NoteResults from "./NoteResults";
import SummaryResults from "./SummaryResults";

export default function SearchContent() {
    const [query, setQuery] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const [loading, setLoading] = useState(false);

    const [results, setResults] = useState({
        videos: [],
        notes: [],
        summaries: []
    });

   async function handleSearch(e) {
    e.preventDefault();

    const searchTerm = query.trim();

    if (!searchTerm) return;

    setLoading(true);

    try {
        const data = await searchContent(searchTerm);

        setResults(data);
        setHasSearched(true);
    } catch (error) {
        console.error("Search failed:", error);
    } finally {
        setLoading(false);
    }
}


    const hasResults = results.videos.length > 0 || results.notes.length > 0 || results.summaries.length > 0;

    return (
        <section className="w-full px-8 py-10">
            <div className="max-w-7xl mx-auto">
                <div className="space-y-4 mb-7">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                            Search
                        </h1>

                        <p className="text-sm md:text-base text-[var(--muted)] mt-3">
                            Find videos, notes, and summaries across your library.
                        </p>
                    </div>

                    <form onSubmit={handleSearch}>
                        <SearchBar
                            value={query}
                            onChange={setQuery}
                        />
                    </form>
                </div>

                {loading && (
                    <p className="text-xs text-[var(--muted)] mb-5">
                        Searching...
                    </p>
                )}

                {hasSearched && !loading && !hasResults ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <h2 className="text-lg font-medium">
                            Found nothing
                        </h2>

                        <p className="text-sm text-[var(--muted)] mt-2">
                            Try searching with different keywords.
                        </p>
                    </div>
                ) : (
                    <>
                        <VideoResults videos={results.videos} />
                        <NoteResults notes={results.notes} />
                        <SummaryResults summaries={results.summaries} />
                    </>
                )}
            </div>
        </section>
    );
}
