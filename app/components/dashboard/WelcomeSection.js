"use client"
import { Plus } from "lucide-react";
import ImportVideo from "./ImportVideo";
import VideoPreview from "./PreviewVideo";
import { getVideoMetadata, importVideo } from "@/app/dashboard/actions";
import { useState } from "react";

export default function WelcomeSection() {
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(false);

    function onCancel() {
        setMetadata(null);
    }
    async function onConfirm() {
        try {
            const video = await importVideo(metadata);
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="w-full px-8 py-10 border-b border-[var(--border)]">
            <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                        Welcome back.
                    </h1>

                    <p className="text-[var(--muted)] mt-3 text-sm md:text-base">
                        Pick up where you left off or add a new video to your library.
                    </p>

                    {/* <button className="flex items-center gap-2 mt-6 w-fit bg-[var(--foreground)] text-[var(--background)] px-5 py-3 rounded-lg text-sm font-semibold hover:opacity-85 transition">
                        <Plus size={17} />
                        Import video
                    </button> */}
                    <div className="mt-4">
                        <ImportVideo setMetadata={setMetadata} setLoading={setLoading} loading={loading} />
                    </div>
                </div>

                <VideoPreview metadata={metadata} onCancel={onCancel} onConfirm={onConfirm} loading={loading} />
            </div>
        </section>
    );
}
