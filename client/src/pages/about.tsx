import { AboutSection } from "@components/aboutsection"
import {Sections} from "@data/about/sections"
import NavBar from "@components/navbar"


export default function About() {
	return (
	<>
	<NavBar/>
	<div className="flex-row center">
		{Object.values(Sections).map(({title, content}) =>
			<AboutSection header={title} key={title}>
				{content}
			</AboutSection>
		)}
	</div>
	</>
	)
}
