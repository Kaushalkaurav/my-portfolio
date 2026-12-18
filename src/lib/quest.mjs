export const STATIONS = [
 {id:'about',title:'About',symbol:'@',x:17,y:22,color:'#7bb5ff',section:'about'},
 {id:'skills',title:'Skills',symbol:'{ }',x:50,y:22,color:'#b8a0ff',section:'skills'},
 {id:'projects',title:'Projects',symbol:'<>',x:83,y:22,color:'#67e8cf',section:'projects'},
 {id:'experience',title:'Experience',symbol:'↗',x:17,y:76,color:'#98b9ff',section:'experience'},
 {id:'achievements',title:'Trophies',symbol:'★',x:50,y:76,color:'#ffca7a',section:'achievements'},
 {id:'contact',title:'Contact',symbol:'✉',x:83,y:76,color:'#efa8e9',section:'contact'},
 {id:'resume',title:'Resume Vault',symbol:'◆',x:83,y:49,color:'#ffc66d',section:'contact'},
];
export const START = {x:8,y:49};
export const isVaultUnlocked = visited => STATIONS.filter(s => s.id !== 'resume').every(s => visited.includes(s.id));
export const explore = (visited, id) => {
 if (!STATIONS.some(s => s.id === id) || visited.includes(id) || (id === 'resume' && !isVaultUnlocked(visited))) return visited;
 return [...visited,id];
};
export const questXP = visited => STATIONS.filter(s => visited.includes(s.id)).length * 100;
export const sanitizeProgress = value => {
 if (!Array.isArray(value)) return [];
 const normal=STATIONS.filter(s=>s.id!=='resume'&&value.includes(s.id)).map(s=>s.id);
 return value.includes('resume')&&isVaultUnlocked(normal)?[...normal,'resume']:normal;
};
