export interface Station {id:string;title:string;symbol:string;x:number;y:number;color:string;section:string}
export const STATIONS:Station[];
export const START:{x:number;y:number};
export function isVaultUnlocked(visited:string[]):boolean;
export function explore(visited:string[],id:string):string[];
export function questXP(visited:string[]):number;
export function sanitizeProgress(value:unknown):string[];
