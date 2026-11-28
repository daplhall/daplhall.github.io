import {type ArticleContent} from "@data/articlecontent"

export const Thoughts  = {
	Discretica : {
		title: "The evolution of discretica",
		content: <p>reflection tag</p>
	},
	HomeSystem : {
		title: "Why i turned my desktop into a compute cluster",
		content: <p>Should have a "architecture tag" and experiment tag</p>
	},
	DataOrientated: {
		title: "Discovering Data Oritentated Design",
		content: <p>should have a Software design/philsophy tag, leanring tag</p>
	},
	SOLID: {
		title: "My interpretation of the SOLID principle",
		content: <p>Software design tag, reflections tag</p>
	},
	Beyond : {
		title: "Designing Interfaces for Software Consumers",
		content: <p>Software design tag, reflection tag</p>
	},
} as const satisfies Record<string, ArticleContent>;
