
"use client"

import { useEffect, useRef } from "react";
import { updateWatchHistory } from "@/app/watch/actions";

export default function YouTubePlayer({ youtubeId, videoId, lastPositionSeconds = 0, isCompleted = false }) {
    const playerRef = useRef(null);
    const containerRef = useRef(null);
    const intervalRef = useRef(null);

    useEffect(() => {
        let player;
        let cancelled = false;

        function saveProgress(isCompleted = false) {
            if (!playerRef.current) return;

            const currentTime = Math.floor(
                playerRef.current.getCurrentTime()
            );

            updateWatchHistory(videoId, currentTime, isCompleted);
        }

        function stopProgressTracking() {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        function startProgressTracking() {
            stopProgressTracking();

            intervalRef.current = setInterval(() => {
                saveProgress();
            }, 10000);
        }

        function loadPlayer() {
            if (cancelled || !containerRef.current) return;

            player = new window.YT.Player(containerRef.current, {
                videoId: youtubeId,
                width: "100%",
                height: "100%",
                playerVars: {
                    playsinline: 1
                },
                events: {
                    onReady: (event) => {
                        if (lastPositionSeconds > 0 && !isCompleted) {
                            event.target.seekTo(lastPositionSeconds, true);
                        }
                    },
                    onStateChange: (event) => {
                        if (event.data === window.YT.PlayerState.PLAYING) {
                            saveProgress();
                            startProgressTracking();
                        }

                        if (event.data === window.YT.PlayerState.PAUSED) {
                            stopProgressTracking();
                            saveProgress();
                        }

                        if (event.data === window.YT.PlayerState.ENDED) {
                            stopProgressTracking();
                            saveProgress(true);
                        }
                    }
                }
            });

            playerRef.current = player;
        }

        if (window.YT?.Player) {
            loadPlayer();
        } else {
            const existingScript = document.querySelector(
                'script[src="https://www.youtube.com/iframe_api"]'
            );

            if (!existingScript) {
                const script = document.createElement("script");
                script.src = "https://www.youtube.com/iframe_api";
                document.body.appendChild(script);
            }

            const previousCallback = window.onYouTubeIframeAPIReady;

            window.onYouTubeIframeAPIReady = () => {
                previousCallback?.();
                loadPlayer();
            };
        }

        return () => {
            cancelled = true;
            stopProgressTracking();
            player?.destroy();
            playerRef.current = null;
        };
    }, [youtubeId, videoId]);

    return (
        <div className="w-full max-w-2xl aspect-video overflow-hidden rounded-xl">
            <div ref={containerRef} className="w-full h-full" />
        </div>
    );
}
