import ContinueWatching from "../components/dashboard/ContinueWatching";
import Overview from "../components/dashboard/Overview";
import RecentCollections from "../components/dashboard/RecentCollections";
import RecentNotes from "../components/dashboard/RecentNotes";
import RecentVideos from "../components/dashboard/RecentVideos";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import { createClient } from "../lib/server";
import { getCollectionCount, getNoteCount, getRecentCollections, getRecentHistory, getRecentNotes, getRecentVideos, getSummaryCount, getVideoCount } from "./actions";

export default async function Dashboard() {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const [
        videoCount,
        noteCount,
        collectionCount,
        summaryCount,
        recentHistory,
        recentVideos,
        recentCollections,
        recentNotes,
    ] = await Promise.all([
        getVideoCount(supabase, user.id),
        getNoteCount(supabase, user.id),
        getCollectionCount(supabase, user.id),
        getSummaryCount(supabase, user.id),
        getRecentHistory(supabase, user.id),
        getRecentVideos(supabase, user.id),
        getRecentCollections(supabase, user.id),
        getRecentNotes(supabase, user.id),
    ]);
    return (
        <main>
            <WelcomeSection />

            <Overview
                videoCount={videoCount}
                noteCount={noteCount}
                collectionCount={collectionCount}
                summaryCount={summaryCount}
            />

            <ContinueWatching videos={recentHistory} />

            <RecentVideos videos={recentVideos} />

            <RecentCollections collections={recentCollections} />

            <RecentNotes notes={recentNotes} />
        </main>
    );
}