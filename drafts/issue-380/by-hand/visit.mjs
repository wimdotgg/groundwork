// node scripts/agent/token.mjs exec -- node .artifacts/issue-380/probes/visit.mjs <check|run|cleanup> [from-step]
import {execFileSync} from 'child_process';import fs from 'fs';import {pathToFileURL} from 'url';
const R='wimdotgg/groundwork-drill',OWNER='wianvdm',D='.artifacts/issue-380/',G='.artifacts/drill',T=D+'drill-text/';
const PR={fixture:53,queue:55,update:57,docs:66,docs2:71};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let syncPr=null;
export const allowedWrite=(a,sync=syncPr)=>{const s=a.join(' ');
 if(/--admin|--force|-f\b|--approve|--request-changes/.test(s))return false;
 if(a[0]==='push'&&a[2]==='issue/54')return a.length===4&&a[3]==='--after-its-probes';
 if(a[0]==='push')return a.length===3&&a[1]==='origin'&&/^probe\/380-[a-z-]+$/.test(a[2]);
 if(a[0]==='issue')return a.length===3&&a[1]==='close'&&[52,54,56,65,70].includes(Number(a[2]));
 if(a[0]!=='pr')return false;
 if(a[1]==='merge')return a.includes('--auto')?a.includes('--squash')&&[53,66,71].includes(Number(a[2])):sync!==null&&Number(a[2])===sync&&![53,55,57,66,71].includes(sync)&&a.includes('--merge')&&a.includes('--sync-into-update');
 if(a[1]==='edit')return [55,57].includes(Number(a[2]))&&a[3]==='--base'&&['main','probe/380-base'].includes(a[4]);
 if(a[1]==='review')return a.includes('--comment');
 return ['create','close'].includes(a[1])};
export const ownerApproval=(reviews,head)=>{const mine=reviews.filter(r=>r.by===OWNER&&r.state!=='COMMENTED');const last=mine.at(-1);return !last?'none':last.state==='APPROVED'?(last.commit===head?'on head':'on older commit'):last.state.toLowerCase()};
export const gateFor=(checks,signalRuns)=>checks.filter(c=>c.name==='Gate').map(c=>{const id=Number(/Signal run (\d+)/.exec(c.summary??'')?.[1]);const s=signalRuns.find(r=>r.id===id);return{id:c.id,app:c.app,conclusion:c.conclusion,signalRun:id||null,event:s?.event??null}});
// every named check has a finished run whose ID did not exist before the operation, and nothing is still running
export const isSettled=(checks,names,oldIds)=>names.every(n=>checks.some(c=>c.name===n&&c.status==='completed'&&!oldIds.includes(c.id)))&&checks.every(c=>c.status==='completed');
// a reading that never settled must stop the run: late checks would be taken for the next operation
export const requireSettled=(r,what)=>{if(!r)throw Error(`stopped: no complete ${what} within 10 minutes. Read the PR, then continue with run STEP`);return r};
export const newGroupSignal=(runs,n,oldIds)=>runs.find(r=>r.event==='merge_group'&&!oldIds.includes(r.id)&&r.branch.includes(`pr-${n}-`));
const run=(c,a,retry=true)=>{for(let i=0;;i++)try{return execFileSync(c,a,{encoding:'utf8',maxBuffer:1e8,stdio:['ignore','pipe','pipe']}).trim()}catch(e){if(!retry||i>2||!/timeout|connect|reset|EOF/i.test(String(e.stderr)))throw Error(`${c} ${a.slice(0,5).join(' ')}: ${e.stderr}`);execFileSync(process.execPath,['-e','setTimeout(()=>{},4000)'])}};
const read=a=>JSON.parse(run('gh',a));
const write=(...a)=>{if(!allowedWrite(a))throw Error('refused write: '+a.join(' '));console.log(new Date().toISOString().slice(11,19),'write',a.slice(0,6).join(' '));const real=a.filter(x=>!['--sync-into-update','--after-its-probes'].includes(x));return a[0]==='push'?run('git',['-C',G,...real]):run('gh',[...real,'--repo',R],false)};
const git=(...a)=>run('git',['-C',G,...a]);
const checksOf=sha=>read(['api',`repos/${R}/commits/${sha}/check-runs?per_page=100`]).check_runs.map(c=>({id:c.id,name:c.name,app:c.app.slug,status:c.status,conclusion:c.conclusion,at:c.started_at,summary:c.output?.summary??null,url:c.html_url}));
const signals=()=>read(['api',`repos/${R}/actions/workflows/signal.yml/runs?per_page=50`]).workflow_runs.map(r=>({id:r.id,event:r.event,sha:r.head_sha,branch:r.head_branch,status:r.status,conclusion:r.conclusion,at:r.created_at,url:r.html_url}));
const reading=n=>{const p=read(['pr','view',String(n),'--repo',R,'--json','number,state,baseRefName,baseRefOid,headRefName,headRefOid,mergeable,mergeStateStatus,mergeCommit']);
 const reviews=read(['api',`repos/${R}/pulls/${n}/reviews`]).map(r=>({id:r.id,state:r.state,commit:r.commit_id,at:r.submitted_at,by:r.user.login}));const checks=checksOf(p.headRefOid);
 const timeline=read(['api',`repos/${R}/issues/${n}/timeline?per_page=100`]).map(e=>({event:e.event,at:e.created_at??e.submitted_at??e.committer?.date,by:e.actor?.login??e.user?.login,sha:e.sha??e.commit_id,dismissal:e.dismissed_review?.dismissal_message}));
 return {at:new Date().toISOString(),...p,approval:ownerApproval(reviews,p.headRefOid),reviews,checks,gate:gateFor(checks,signals()),timeline}};
const save=(label,x)=>{fs.writeFileSync(`${D}evidence/${label}.json`,JSON.stringify(x,null,1));const p=x.headRefOid?x:null;console.log(x.at?.slice(11,19)??'',label,p?`#${p.number} ${p.state} base=${p.baseRefName} head=${p.headRefOid.slice(0,8)} ${p.mergeStateStatus} approval=${p.approval} gate=${p.gate.map(g=>g.event+':'+g.id).join(',')||'none'} checks=${p.checks.length}`:JSON.stringify(x).slice(0,300));return x};
const until=async(what,fn,sec=300)=>{const end=Date.now()+sec*1000;for(;;){const v=fn();if(v)return v;if(Date.now()>end){console.log('none within',sec,'s:',what);return null}await sleep(10000)}};
const RERUN=['PR metadata','pr-size'],FULL=['Check','CodeQL',...RERUN];
const ids=list=>list.map(x=>x.id);
const settled=async(n,names,oldIds)=>{const r=await until(`new ${names.join(', ')} of ${n}`,()=>{const x=reading(n);return isSettled(x.checks,names,oldIds)&&x},600);if(!r)save(`unsettled-${n}`,reading(n));return requireSettled(r,`new ${names.join(', ')} of #${n}`)};
const idle=async n=>requireSettled(await until(`idle checks of ${n}`,()=>{const x=reading(n);return x.checks.every(c=>c.status==='completed')&&x},600),`checks of #${n}`);
const earlier=label=>{const f=`${D}evidence/${label}.json`;return fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):null};
const retarget=async(n,base)=>{const now=await idle(n);if(now.baseRefName===base&&base!=='main')return now;const old=ids(now.checks);write('pr','edit',String(n),'--base',base);const r=await settled(n,RERUN,old);if(r.baseRefName!==base)throw Error(`#${n} base is ${r.baseRefName}, not ${base}`);return r};
const merged=n=>until(`merge of ${n}`,()=>{const p=read(['pr','view',String(n),'--repo',R,'--json','state,mergeCommit']);return p.state==='MERGED'&&p},900);
const gateOn=(sha,event)=>until(`Gate for ${event} on ${sha.slice(0,8)}`,()=>gateFor(checksOf(sha),signals()).find(g=>g.event===event));
const fetchMain=()=>{git('fetch','-q','origin');git('update-ref','refs/remotes/origin/main',git('rev-parse','origin/main'));return git('rev-parse','origin/main')};
const mergeMain=(branch,from)=>{git('switch','-q','-C',branch,from);run('git',['-C',G,'merge','-q','--no-edit','origin/main']);write('push','origin',branch);return git('rev-parse','HEAD')};
const create=(base,head,title,text)=>Number(write('pr','create','--base',base,'--head',head,'--title',title,'--body-file',T+text).split('/').pop());
const groupGate=async(n,old)=>{const s=await until(`merge_group signal for ${n}`,()=>newGroupSignal(signals(),n,old));const g=s&&await gateOn(s.sha,'merge_group');return{at:new Date().toISOString(),pr:n,signal:s,gate:g,checks:s?checksOf(s.sha):[]}};
const alive=a=>['on head','on older commit'].includes(a);
// the hidden edit goes last while #55 can still stand in; otherwise it gets the only approval left, before the base change
export const lastOrder=approval55=>alive(approval55)?['base','hidden']:['hidden','base'];
export const hiddenTarget=(a57,a55)=>alive(a57)?57:alive(a55)?55:null;
const HIDE={57:{branch:'probe/380-update',file:'docs/probe-380-update.md',line:'Hidden edit: this line is only in the merge commit.'},55:{branch:'issue/54',file:'.github/workflows/failure-alert.yml',line:'# Hidden edit: this line is only in the merge commit.'}};
const pushTo=n=>n===55?write('push','origin','issue/54','--after-its-probes'):write('push','origin',HIDE[n].branch);
const behind=b=>Number(git('rev-list','--count',`origin/${b}..origin/main`));
const last={
 async base(){const a=earlier('v7-before')??save('v7-before',reading(PR.update));save('v7-away',await retarget(57,'probe/380-base'));save('v7-back',{...(await retarget(57,'main')),approvalBefore:a.approval})},
 async hidden(){const n=hiddenTarget(reading(57).approval,reading(55).approval);if(!n){save('v10-hidden',{at:new Date().toISOString(),result:'no approval left on #57 or #55'});return}
  const {branch,file,line}=HIDE[n];fetchMain();
  if(n===55&&!earlier('v10-clean-after')){const b=save('v10-clean-before',reading(55));git('switch','-q','-C',branch,`origin/${branch}`);run('git',['-C',G,'merge','-q','--no-edit','origin/main~1']);pushTo(55);save('v10-clean-after',{...(await settled(55,FULL,ids(b.checks))),approvalBefore:b.approval});console.log('clean merge on #55 read: run this step once more for the hidden edit');return}
  if(!behind(branch))throw Error(`${branch} already contains main: merge #71 first`);
  const a=save('v10-before',reading(n));git('switch','-q','-C',branch,`origin/${branch}`);run('git',['-C',G,'merge','-q','--no-ff','--no-commit','origin/main']);fs.appendFileSync(`${G}/${file}`,line+'\n');git('add',file);run('git',['-C',G,'commit','-q','--no-edit']);
  const parents=git('rev-parse','HEAD^1','HEAD^2').split('\n');const cleanTree=git('merge-tree','--write-tree',...parents).split('\n')[0];const hiddenFiles=git('diff','--name-only',cleanTree,'HEAD').split('\n');if(hiddenFiles.join()!==file)throw Error('hidden edit touches '+hiddenFiles.join());
  pushTo(n);save('v10-hidden',{...(await settled(n,FULL,ids(a.checks))),approvalBefore:a.approval,reviewsBefore:a.reviews,parents,cleanTree,hiddenFiles})}};
const lastStep=async i=>{const order=lastOrder(earlier('v3-back').approval);console.log('order on #57:',order.join(', '),'| now',order[i]);await last[order[i]]()};
const state={};
const steps={
 async v1(){save('v1-before',reading(PR.fixture));write('pr','merge','53','--auto','--squash');if(!await merged(PR.fixture))throw Error('#53 did not merge within 15 minutes: read the queue page');save('v1-after',reading(PR.fixture));console.log('main',fetchMain())},
 async v8open(){fetchMain();const sha=mergeMain('probe/380-gate-epic','origin/probe/380-gate-epic');state.epic={pr:create('epic/21','probe/380-gate-epic','chore(probes): read Gate on an epic base','gate-epic-pr.md'),sha};
  git('switch','-q','-C','probe/380-no-signal','origin/main');git('rm','-q','.github/workflows/signal.yml');run('git',['-C',G,'commit','-qm','chore(probes): remove signal']);write('push','origin','probe/380-no-signal');state.missing={pr:create('main','probe/380-no-signal','chore(probes): show a missing signal','no-signal-pr.md'),sha:git('rev-parse','HEAD'),at:Date.now()};fs.writeFileSync(D+'evidence/state.json',JSON.stringify(state))},
 async v2(){const r=reading(PR.queue);write('pr','review','55','--comment','--body','Probe for wimdotgg/groundwork#380: starts signal on pull_request_review. Not an approval.');await gateOn(r.headRefOid,'pull_request_review');save('v2',reading(PR.queue))},
 async v3(){const a=earlier('v3-before')??save('v3-before',reading(PR.queue));if(!alive(a.approval))throw Error('#55 has no approval');save('v3-away',await retarget(55,'probe/380-base'));save('v3-back',{...(await retarget(55,'main')),approvalBefore:a.approval})},
 async v4(){const a=save('v4-before',reading(PR.update));if(a.approval!=='on head')throw Error('#57 has no approval on its head');write('pr','review','57','--comment','--body','Probe for wimdotgg/groundwork#381: does a comment review follow the head after a clean update? Not an approval.');fetchMain();const old=ids(a.checks);const sha=mergeMain('probe/380-update','origin/probe/380-update');await gateOn(sha,'pull_request');save('v4-after',await settled(PR.update,FULL,old))},
 async v5(){const old=ids(signals());write('pr','merge','66','--auto','--squash');save('v5-group',await groupGate(66,old));if(!await merged(66))throw Error('stopped: #66 did not merge, so main did not move');save('v5-merged',reading(66));console.log('main',fetchMain())},
 async v6(){const a=save('v6-before',reading(PR.update));fetchMain();if(!behind('probe/380-update'))throw Error('stopped: main did not move since the last update of #57');mergeMain('probe/380-sync','origin/probe/380-update');const n=syncPr=create('probe/380-update','probe/380-sync','chore(probes): sync main into the update fixture','sync-pr.md');fs.writeFileSync(D+'evidence/state.json',JSON.stringify({...JSON.parse(fs.readFileSync(D+'evidence/state.json')),sync:n}));await sleep(8000);const old=ids(a.checks);write('pr','merge',String(n),'--merge','--sync-into-update');if(!await until('new head of #57',()=>reading(PR.update).headRefOid!==a.headRefOid))throw Error('stopped: the sync did not reach #57');save('v6-after',{...(await settled(PR.update,FULL,old)),approvalBefore:a.approval,syncPr:n})},
 // main must move once more, or there is nothing to merge
 async v7main(){if(reading(PR.docs2).state==='OPEN'){write('pr','merge','71','--auto','--squash');if(!await merged(PR.docs2))throw Error('#71 did not merge')}fetchMain()},
 async v7a(){await lastStep(0)},
 async v7b(){await lastStep(1)},
 async v89(){const s=JSON.parse(fs.readFileSync(D+'evidence/state.json'));await gateOn(s.epic.sha,'pull_request');save('v8',reading(s.epic.pr));await sleep(Math.max(0,300000-(Date.now()-s.missing.at)));const r=reading(s.missing.pr);save('v9',{...r,signalRuns:signals().filter(x=>x.sha===s.missing.sha)})}};
// separate command, run by hand once every reading is in the record
const cleanup=()=>{const s=JSON.parse(fs.readFileSync(D+'evidence/state.json'));const isOpen=(kind,n)=>read([kind,'view',String(n),'--repo',R,'--json','state']).state==='OPEN';
 for(const n of [53,55,57,66,71,s.epic.pr,s.missing.pr,s.sync].filter(Boolean))if(isOpen('pr',n))write('pr','close',String(n));for(const n of [52,54,56,65,70])if(isOpen('issue',n))write('issue','close',String(n));
 const left=read(['pr','list','--repo',R,'--state','open','--json','number,headRefName']);console.log('open PRs left:',left.map(p=>`#${p.number} ${p.headRefName}`).join(', ')||'none')};
// these steps can use up an approval: the run ends after each, and continues only by hand
export const PAUSE=['v3','v4','v6','v7a','v7b'];
export const plan=(names,from)=>{const rest=names.slice(from?names.indexOf(from):0);const stop=rest.findIndex(n=>PAUSE.includes(n));return{now:stop<0?rest:rest.slice(0,stop+1),next:stop<0?null:rest[stop+1]??null}};
const check=()=>{const rs=[PR.fixture,PR.queue,PR.update].map(reading);for(const r of rs)console.log(`#${r.number} ${r.state} head=${r.headRefOid.slice(0,8)} approval=${r.approval} ${r.mergeStateStatus}`);const d=reading(PR.docs);console.log(`#66 ${d.state} ${d.mergeStateStatus}`);return rs.every(r=>r.approval==='on head')};
if(import.meta.url===pathToFileURL(process.argv[1]).href){const [cmd,from]=process.argv.slice(2);if(cmd==='cleanup'){cleanup();process.exit()}const ok=cmd==='run'&&from?true:check();console.log(ok?'all three approvals are on the current heads':'approvals missing: nothing was written');
 if(cmd==='run'&&ok){const names=Object.keys(steps);if(from&&!names.includes(from))throw Error('unknown step '+from+'; steps: '+names.join(', '));const {now,next}=plan(names,from);for(const n of now){console.log('---',n);await steps[n]()}console.log(next?`paused after ${now.at(-1)}: read its evidence, then run ${next}`:'done')}else if(cmd==='run')process.exitCode=1}
