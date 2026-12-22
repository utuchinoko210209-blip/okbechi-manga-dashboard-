export const id=()=>globalThis.crypto.randomUUID();
export const dateKey=(d=new Date(),tz='Asia/Tokyo')=>new Intl.DateTimeFormat('sv-SE',{timeZone:tz,dateStyle:'short'}).format(d);
export const validDay=d=>typeof d==='string'&&/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
export const defaultStages=['プロット','ネーム','下書き','ペン入れ','ベタ','トーン','完成'];
export const heatPalette=['#F0F2F4','#DCE7F0','#BCCDDD','#8EA8BF','#607D99','#3F5871'];
export const shade=n=>heatPalette[n===0?0:n===1?1:n<=3?2:n<=5?3:n<=8?4:5];
export const fresh=()=>({version:2,timezone:'Asia/Tokyo',projects:[],records:[]});
const text=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
const integer=(v,min=0,max=999999)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
export function parseState(s){
 if(!s||s.version!==2||s.timezone!=='Asia/Tokyo'||!Array.isArray(s.projects)||!Array.isArray(s.records))throw new Error('バックアップ形式が正しくありません。');
 const ids=new Set();
 for(const p of s.projects){if(!p||!text(p.id,100)||ids.has(p.id)||!text(p.title,100)||!integer(p.targetPages,1)||!validDay(p.startDate)||(p.deadline!==''&&!validDay(p.deadline))||!Array.isArray(p.progress)||p.progress.length!==7||!p.progress.every(x=>integer(x)))throw new Error('作品データの形式が正しくありません。');ids.add(p.id)}
 const rids=new Set();for(const r of s.records){if(!r||!text(r.id,100)||rids.has(r.id)||!ids.has(r.project)||!validDay(r.date)||!integer(r.stage,0,6)||!integer(r.pages)||!integer(r.progressAdded)||!integer(r.minutes)||!text(r.kind,20)||!['completion','revision'].includes(r.kind)||typeof r.memo!=='string'||r.memo.length>500)throw new Error('作業履歴の形式が正しくありません。');rids.add(r.id)}
 return s;
}
export const sum=(a)=>a.reduce((x,y)=>x+y,0);
