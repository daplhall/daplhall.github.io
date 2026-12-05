import {type ArticleContent} from "@data/articlecontent"
import Article from "@components/content/article"
import DOD from "@data/logbook/content/DOD.md?raw"
import Interfaces from "@data/logbook/content/intefaces.md?raw"
/*
import Discretica from "@data/logbook/content/discretica.md?raw"
import Cluster from "@data/logbook/content/cluster.md?raw"
import Solid from "@data/logbook/content/solid.md?raw"
*/

export const Thoughts  = {
	/*Discretica : {
		title: "The evolution of discretica",
		content: <Article>{Discretica}</Article>
	},
	HomeSystem : {
		title: "Why i turned my desktop into a compute cluster",
		content: <Article>{Cluster}</Article>
	},*/
	DataOrientated: {
		title: "How one paragraf demystifed object orientated programming",
		content: <Article>{DOD}</Article>
	},
/*	SOLID: {
		title: "My interpretation of the SOLID principle",
		content: <Article>{Solid}</Article>
	},*/
	Beyond : {
		title: "Learning to Design Interfaces for Software Consumers",
		content: <Article>{Interfaces}</Article>
	},
} as const satisfies Record<string, ArticleContent>;
