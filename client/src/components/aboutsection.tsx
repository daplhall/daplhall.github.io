import { type ReactNode } from "react";

export interface AboutSectionPro{
	header: string;	
	children: ReactNode;
};

export function AboutSection({header, children}:AboutSectionProb){
	return (
		<div className="container center flex col justify-start flex-row flex-align-center" style={{overflowWrap: "break-word"}}>
			<div style={{width: '30%'}}> 
				<h2 className="text-center">{header}</h2>
			</div>
			<div style={{width: '70%'}}> 
				{children}
			</div>
		</div>
	)

}
