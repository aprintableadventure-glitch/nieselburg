/* Shared types for the game. The files in src/game share one scope, so these are visible everywhere. */
type Dict<T=any>={[k:string]:T};
/* the save state is what fresh() builds, plus fields that older code adds later on */
interface StateExtras{gl?:{n:Dict<number>,sel:string|null,on:string|null,left:number};kf?:{n:Dict<number>,on:string|null,b:number};flat?:Dict<{k:string,lv:number}>;paper?:{done:string[]};bossCD?:any;lodg?:{pick?:Dict<string>,offer?:Dict<string[]>};region?:any;fac?:string;fkit?:Dict<number>;gems?:any;gemSeen?:any;gemSpent?:any;grit?:number;tgate?:Dict<number>;rrSpent?:any;upSpent?:number;calls?:any;combo?:any;csq?:any;duelName?:any;duelRec?:any;intAcc?:any;lf?:any;logSeenN?:any;newsSeen?:any;res?:any;roachUsed?:any;setBest?:any;skLast?:any;skN?:any;skOff?:any;treeCapMsg?:any;treeMsg?:any;shiftMsg?:any;tripC?:any;}
interface UiExtras{ask?:any;atab?:any;cpath?:any;csel?:any;emb?:any;eng?:any;flash?:any;flashT?:any;foldDirty?:any;hideEph?:any;hq?:any;lfOpen?:any;liteN?:any;logOpen?:any;mtab?:any;ownUrl?:any;sellAll?:any;tconf?:any;ttab?:any;tview?:any;vbs?:any;walk?:any;wtab?:any;}
interface StatsExtras{dr?:any;tough?:any;soak?:any;ghost?:boolean;evaCut?:number;gsk?:Dict<number>;eslow?:number;scratch?:any;scrP?:any;dAdd?:any;lowF?:any;critRes?:any;armAdd?:any;bleedFlat?:any;bleedHp?:any;bleedP?:any;bleedSpd?:any;blood?:any;charge?:any;convAdd?:any;cpts?:any;gearx?:any;hpAdd?:any;hpdmg?:any;k_spikes?:any;last?:any;matx?:any;pts?:any;resK?:any;skills?:any;spent?:any;sure?:any;thornBleed?:any;thornsTot?:any;unbreak?:any;}
type GameState=ReturnType<typeof fresh>&StateExtras;
/* adds the type of fields that are set later to an object literal, without changing the object */
const withX=<X,>()=><T,>(o:T)=>o as T&X;
/* the game keeps its numbers in plain objects (stat bonuses, counters, materials): reading them back gives plain values */
interface ObjectConstructor{entries(o:any):[string,any][];values(o:any):any[];fromEntries(e:Iterable<readonly any[]>):any}
