import ReactMarkdown from "react-markdown";
import type { MarkdownDump } from "@data/projects/markdown"
import remarkMath from 'remark-math'
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

type MarkdownProps = MarkdownDump;

export default function Markdown({ children }: MarkdownProps) {
	console.log("MARKDOWN INPUT:", JSON.stringify(children));
	console.log(children);
	console.log(JSON.stringify(children));
	return <ReactMarkdown
	  remarkPlugins={[remarkMath]}
	  rehypePlugins={[rehypeKatex]}
	>
	  {children}
	</ReactMarkdown>
}
