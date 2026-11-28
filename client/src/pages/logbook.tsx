import NavBar from "@components/navbar"
import HighlightDetails from "@components/highlight.tsx" 
import { Thoughts } from "@data/logbook/thoughts"

export default function Logbook(){
	return (
		<>
		<NavBar/>
		<div className="container center">
		<h1> Logbook </h1>
		<p> Welcome to my logbook, the purpose of this page simply for me share experiments and learnings. Below you will find some articles that i found interesting enough to share. </p>
		{Object.values(Thoughts).map( ({title, content}) =>
			<HighlightDetails name={title} key={title}>
				{content}
			</HighlightDetails>
		)}
		</div>
		</>
	)
}

