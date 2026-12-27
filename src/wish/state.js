// The two things that can be in only one state at a time: which view is up, and what a level is waiting for.
// Each lists where it may go next. Anything else is refused, and noted in `refused` for the checks to read.
const refused=[];
const machine=(name,next,at)=>({at,is(...s){return s.includes(this.at)},go(to){if(!next[this.at].includes(to)){refused.push(`${name}: ${this.at} to ${to}`);return false}this.at=to;return true}});
const VIEWS={title:['intro','town','level'],intro:['town','level'],town:['town','room','level','finale'],room:['room','town','level'],level:['level','room','town'],finale:['town']};
const PHASES={loading:['idle'],idle:['asking','acting','loading'],asking:['idle','loading'],acting:['idle','won','lost','loading'],won:['loading'],lost:['acting','loading']};
const view=Object.assign(machine('view',VIEWS,'title'),{place:null,level:null});
if(typeof module!=='undefined')module.exports={machine,VIEWS,PHASES,refused};
