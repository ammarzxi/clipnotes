"use client";

import CollectionsGrid from "./CollectionsGrid";
import CollectionModal from "./CollectionModal";
import SearchBar from "./SearchBar";

import { useState } from "react";
import WelcomeSection from "./WelcomeSection";

export default function CollectionContent({ collections, onCreate }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const filteredCollections = collections.filter((collection) => collection.title.toLowerCase().includes(query.toLowerCase()));

    return (
            <>
            <WelcomeSection onCreate={() => setIsModalOpen(true)} />
            <SearchBar search={search} setSearch={setSearch} onSubmit={() => setQuery(search.trim())} />
            <CollectionsGrid collections={filteredCollections} />

            <CollectionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreate={onCreate}
            />
        </>
    )
}