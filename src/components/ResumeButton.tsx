import {asset,profile} from '../data/profile';
function draft(){
 const lines=[profile.name,'PROFILE DRAFT — official résumé PDF not supplied',profile.role+' at '+profile.company,'',profile.education,profile.college,profile.semester,'','Skills',...profile.skills.map(s=>s.name+': '+s.tools.join(', ')),'','Selected public repositories',...profile.projects.map(p=>p.name+' — '+p.repo),'','Achievements',...profile.achievements.map(a=>a.title+' — '+a.detail),profile.github];
 const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a');a.href=url;a.download='Kaushal-Kaurav-Profile-Draft.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function ResumeButton(){return profile.resumeUrl?<a className="button primary" href={asset(profile.resumeUrl)} download>Download résumé</a>:<button className="button primary" onClick={draft}>Download résumé draft (.txt)</button>}
