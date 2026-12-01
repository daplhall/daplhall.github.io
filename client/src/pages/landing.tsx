import Project from "@components/project"
import Avatar from "@components/avatar"
import NavBar from "@components/navbar"
import { wip, finished} from "@data/projects/project"
import { Daniel } from "@data/avatar/base"

export default function About() {
    return (
	<>
	<NavBar/>
	<div className="container center flex flex-center flex-align-center" style={{ marginTop: "24px" }}>
		<Avatar avatar={Daniel} />
        </div >
	<div className="container center">
		<div className="fill">
			<h1>Things i have built</h1>
			<p>A collection of projects, experiments and things I've enjoyed creating.</p>
			{finished.map((project)=>
				<Project project={project} />
			)}
			<h1>Things i am working on</h1>
			<p>A collection of projects i am currently working on</p>
			{wip.map((project)=>
				<Project project={project} />
			)}
		</div>
	</div>
        </>
    )
}
