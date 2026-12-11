
"use client";

import { useState } from "react";

import { loadMoreHistory } from "../../history/actions";
import WelcomeSection from "./WelcomeSection";
import HistoryStats from "./HistoryStats";
import HistoryFilters from "./HistoryFilters";
import HistoryList from "./HistoryList";
import LoadMore from "./LoadMore";

export default function HistoryContent({ initialHistory, stats }) {
  const [history, setHistory] = useState(initialHistory);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialHistory.length === 20);

  const filteredHistory = history.filter((video) => {
    return (
      activeFilter === "all" ||
      (activeFilter === "completed" && video.is_completed) ||
      (activeFilter === "in-progress" && !video.is_completed)
    );
  });

  async function handleLoadMore() {
    setLoading(true);

    const newHistory = await loadMoreHistory(history.length);

    setHistory((prev) => [...prev, ...newHistory]);
    setHasMore(newHistory.length === 20);
    setLoading(false);
  }

  return (
    <main>
      <WelcomeSection />

      <section className="w-full px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <HistoryStats stats={stats} />

          <HistoryFilters
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />

          <HistoryList history={filteredHistory} />

          <LoadMore
            onLoadMore={handleLoadMore}
            loading={loading}
            hasMore={hasMore}
          />
        </div>
      </section>
    </main>
  );
}
