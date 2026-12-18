import {type Project} from '../data/profile';
export default function ProjectCard({project,onDetails}:{project:Project;onDetails:(p:Project)=>void}) {
  return <article className="project-card">
    <div className={'project-art '+project.visual} aria-label="Illustration of project concept">
      <div className="project-browser"><div className="browser-bar"><i/><i/><i/><span>{project.name}</span></div>
        {project.visual==='vote' ? <div className="mock-dashboard"><div className="mock-sidebar"><b>VS</b><i/><i/><i/></div><div className="mock-area"><div className="mock-heading">Election dashboard</div><div className="mock-blocks"><div/><div/><div/></div><div className="chart"><i/><i/><i/><i/><i/><i/></div></div></div> : project.visual==='recruitment' ? <div className="mock-recruit"><div className="mock-heading">Find your next opportunity</div><div className="mock-search">Search roles, skills, location</div><div className="mock-list">{['Candidate portal','Hiring enquiries','Applications'].map(s=><div key={s}><span/><b>{s}</b><i/></div>)}</div></div> : <div className="mock-chai"><div className="tea-cup"><div/></div><div><b>Royal Chai</b><span>Brewing soon.</span></div></div>}
      </div><span className="concept-label">Concept illustration</span>
    </div>
    <div className="project-content"><div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
    <div className="card-actions"><button className="button small secondary" onClick={()=>onDetails(project)}>Project details</button><a className="text-link" href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a>{project.demo&&<a className="text-link" href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}</div></div>
  </article>
}
