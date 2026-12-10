"use server"

import { getSummary } from "../lib/summary";
import { getTranscript, parseTranscript } from "../lib/transcript";

export async function handleGenerateSummary(ytId) {
    const transcript = await getTranscript(ytId);
    const parsedTranscript = parseTranscript(transcript);
    const summary = await getSummary(parsedTranscript);
    return summary;
};
