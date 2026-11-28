import Article from "@components/content/article";
import Me from "@data/about/content/me.md?raw";
import DevApproach from "@data/about/content/dev-apporach.md?raw";
import {type ArticleContent} from "@data/articlecontent";


export const Sections = {
	AboutMe: {
		title: "Background and interest",
		content: <Article>{Me}</Article>

	},
	AsDev: {
		title: "Development Approach",
		content: <Article>{DevApproach}</Article>
	},
	Beyond : {
		title: "Beyond the 9-17",
		content: <p>hello</p>
	},
	Logbook : {
		title: "Logbook",
		content: <p>hello</p>
	},
} as const satisfies Record<string, ArticleContent>;

