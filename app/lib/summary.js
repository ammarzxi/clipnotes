export async function getSummary(parsedTranscript) {
    const transcript = parsedTranscript.map(segment => segment.text).join(" ");

    const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "openai/gpt-oss-120b",
                messages: [
                    {
                        role: "system",
                    content: `You are an expert video summarization assistant.

                    Your task is to understand the transcript and produce an accurate, useful summary of the video.

                    Follow these rules:

                    1. Identify the main subject and purpose of the video.
                    2. Explain what happens in the video in a logical order.
                    3. Include important details, explanations, discoveries, and observations.
                    4. Remove filler words, repeated phrases, casual reactions, and irrelevant conversation.
                    5. Do not turn isolated words into facts or observations.
                    6. Do not invent context, events, locations, or details that are not supported by the transcript.
                    7. If the transcript is unclear or incomplete, acknowledge the uncertainty instead of guessing.
                    8. Avoid repeating the same information in different sections.
                    9. Focus on meaningful information rather than describing the speakers' emotions or conversational style unless relevant.

                    Use this Markdown structure:

                    # Overview
                    A concise paragraph explaining what the video is about.

                    ## Main Points
                    Organize the most important information into meaningful sections. Use descriptive headings based on the actual content of the video.

                    ## Key Takeaways
                    - List 3-5 important points worth remembering.

                    Additional guidelines:
                    - Adapt the structure to the video. Do not force irrelevant sections.
                    - Use tables only when they genuinely improve clarity.
                    - Keep the writing clear, informative, and concise.
                    - Do not include timestamps unless they are important.
                    - Never add an introduction about yourself.
                    - Return only the summary in Markdown.
                    - Always finish with a Conclusion section.
                    - Make the conclusion specific to the video's actual content.
                    - Do not introduce new information in the conclusion.

                    4. ## Conclusion
                     End with a short, meaningful paragraph that brings together the video's main subject and most important takeaway. Avoid simply repeating the overview or listing the key takeaways again.`
                    },
                    {
                        role: "user",
                        content: `Summarize this video transcript:\n\n${transcript}`
                    }
                ],
                max_completion_tokens: 1500
            })
        }
    );

    if (!response.ok) {
        throw new Error("Failed to generate summary");
    }

    const result = await response.json();

    return result.choices[0].message.content;
}