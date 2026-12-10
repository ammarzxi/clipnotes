
import { XMLParser } from "fast-xml-parser";
import { Innertube } from "youtubei.js";

export async function getTranscript(videoId) {
    const yt = await Innertube.create();

    const info = await yt.getBasicInfo(videoId, {
        client: "ANDROID"
    });

    const tracks = info.captions?.caption_tracks || [];

    if (!tracks.length) {
        throw new Error("NO_TRANSCRIPT");
    }

    const englishTrack = tracks.find(
        track => track.language_code === "en"
    );

    if (!englishTrack) {
        throw new Error("NO_ENGLISH_TRANSCRIPT");
    }

    const response = await fetch(englishTrack.base_url);

    if (!response.ok) {
        throw new Error("TRANSCRIPT_FETCH_FAILED");
    }

    return await response.text();
}

export function parseTranscript(transcript) {
    const parser = new XMLParser({
        ignoreAttributes: false,
        attributeNamePrefix: ""
    });

    const result = parser.parse(transcript);

    const captions = result.timedtext.body.p;

    if (!captions) {
        throw new Error("Transcript is empty");
    }

    const segments = Array.isArray(captions)
        ? captions
        : [captions];

    return segments.map(segment => ({
        text: segment["#text"] || "",
        start: Number(segment.t) / 1000,
        duration: Number(segment.d) / 1000
    }));
}
