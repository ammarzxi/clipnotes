
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Markdown({ content }) {
    return (
        <div className="space-y-4 text-sm leading-7 text-[var(--muted)]">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="text-xl font-semibold text-[var(--foreground)]">
                            {children}
                        </h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className="text-lg font-semibold text-[var(--foreground)]">
                            {children}
                        </h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className="text-base font-semibold text-[var(--foreground)]">
                            {children}
                        </h3>
                    ),
                    p: ({ children }) => (
                        <p className="leading-7">{children}</p>
                    ),
                    ul: ({ children }) => (
                        <ul className="list-disc space-y-2 pl-5">
                            {children}
                        </ul>
                    ),
                    ol: ({ children }) => (
                        <ol className="list-decimal space-y-2 pl-5">
                            {children}
                        </ol>
                    ),
                    li: ({ children }) => (
                        <li className="pl-1">{children}</li>
                    ),
                    strong: ({ children }) => (
                        <strong className="font-semibold text-[var(--foreground)]">
                            {children}
                        </strong>
                    ),
                    hr: () => <hr className="border-[var(--border)]" />,
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}
