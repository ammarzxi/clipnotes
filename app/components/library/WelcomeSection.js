
"use client";

import { useState } from "react";
import { Video } from "lucide-react";
import ImportVideo from "../dashboard/ImportVideo";
import VideoPreview from "../dashboard/PreviewVideo";
import { importVideo } from "@/app/dashboard/actions";
import useLibraryActions from "@/app/library/utils";


export default function WelcomeSection({ videoCount }) {
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(false);
    const refresh = useLibraryActions();
    function onCancel() {
        setMetadata(null);
    }

    async function onConfirm() {
        try {
            setLoading(true);
            const video = await importVideo(metadata);
            setMetadata(null);
            refresh();
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="w-full px-8 py-10 border-b border-[var(--border)]">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <div className="space-y-3">
                        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                            Your Library
                        </h1>

                        <p className="text-sm md:text-base text-[var(--muted)]">
                            Your collection of saved videos, all in one place.
                        </p>
                    </div>

                    <div className="mt-7">
                        <ImportVideo
                            loading={loading}
                            setLoading={setLoading}
                            setMetadata={setMetadata}
                        />
                    </div>

                    <div className="flex items-center gap-2 mt-7 text-xs font-medium text-[var(--muted)]">
                        <Video size={15} />
                        <span>{videoCount} saved videos</span>
                    </div>
                </div>

                <VideoPreview
                    metadata={metadata}
                    onCancel={onCancel}
                    onConfirm={onConfirm}
                    loading={loading}
                />
            </div>
        </section>
    );
}
