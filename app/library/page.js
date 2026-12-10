import VideosGrid from "../components/library/VideosGrid";
import WelcomeSection from "../components/library/WelcomeSection";
import { createClient } from "../lib/server"
import { getAllCollections, getAllVideos, getVideoCount } from "./actions";

export default async function Library() {
    const supabase = await createClient();
    const {data : { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const [videoCount, videos, collections] = await Promise.all([
        getVideoCount(supabase, user.id),
        getAllVideos(supabase, user.id),
        getAllCollections(supabase, user.id)
    ])

    return (
        <main>
            <WelcomeSection videoCount={videoCount} />

            <VideosGrid videos={videos} collections={collections} />
        </main>
    )
}