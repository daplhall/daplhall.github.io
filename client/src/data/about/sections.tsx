import Markdown from "@components/content/markdown";
import Me from "@data/about/content/me.md?raw";
//import OutsideWork from "@data/about/content/work.md?raw";
import DevApproach from "@data/about/content/dev-apporach.md?raw";
import {type ArticleContent} from "@data/articlecontent";


export const Sections = {
	AboutMe: {
		title: "Background and interest",
		content: <Markdown>{Me}</Markdown>

	},
	AsDev: {
		title: "Development Approach",
		content: <Markdown>{DevApproach}</Markdown>
	},
	/*Beyond : {
		title: "Beyond the 9-17",
		content: <Markdown>{OutsideWork}</Markdown>
	},*/
} as const satisfies Record<string, ArticleContent>;

