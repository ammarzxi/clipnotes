
export function getYoutubeVideoId(url) {
    try {
        const parsedUrl = new URL(url);
        const hostname = parsedUrl.hostname.replace(/^www\./, "");

        let videoId;

        if (hostname === "youtube.com" || hostname === "m.youtube.com") {
            videoId = parsedUrl.searchParams.get("v");
        } else if (hostname === "youtu.be") {
            videoId = parsedUrl.pathname.slice(1);
        } else {
            return null;
        }

        if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
            return null;
        }

        return videoId;
    } catch {
        return null;
    }
}

export function parseDuration(duration) {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

    if (!match) return 0;

    const hours = Number(match[1] || 0);
    const minutes = Number(match[2] || 0);
    const seconds = Number(match[3] || 0);

    return hours * 3600 + minutes * 60 + seconds;
}