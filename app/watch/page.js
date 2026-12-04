import RecentlyAdded from "../components/watch/RecentlyAdded";
import RecentlyWatched from "../components/watch/RecentlyWatched";
import YourCollections from "../components/watch/YourCollections";
import YouTubePlayer from "../components/watch/YoutubePlayer";
import { createClient } from "../lib/server";
import { getRecentlyAdded, getRecentlyWatched, getYourCollections } from "./actions";

export default async function Watch() {
    const supabase = await createClient();
    const {data: { user }} = await supabase.auth.getUser();
    if (!user) return null;

    const [videos, collections, videosHistory] = await Promise.all([
        getRecentlyAdded(supabase, user.id),
        getYourCollections(supabase, user.id),
        getRecentlyWatched(supabase, user.id),
    ])

    return (
        <main className="p-8">
            <RecentlyAdded videos={videos} />
            <YourCollections collections={collections} />
            <RecentlyWatched videos={videosHistory} />
        </main>
    );
}