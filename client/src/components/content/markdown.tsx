import ReactMarkdown from "react-markdown";
import type { MarkdownDump } from "@data/projects/markdown"
import remarkMath from 'remark-math'
import rehypeMathML from '@daiji256/rehype-mathml';


type MarkdownProps = MarkdownDump;

export default function Markdown({ children }: MarkdownProps) {
	return <ReactMarkdown
	  remarkPlugins={[remarkMath]}
	  rehypePlugins={[rehypeMathML]}
	>
	  {children}
	</ReactMarkdown>
}
