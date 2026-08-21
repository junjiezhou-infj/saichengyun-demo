const app = document.querySelector('#app');
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const esc = (value) => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#039;', '"':'&quot;' }[char]));
// 静态站点可直接部署为同行体验版；本机服务仍保留私有验收数据和 Word 导出。
const publicDemoMode = Boolean(window.SAICHENGYUN_PUBLIC_DEMO_MODE) || !['localhost','127.0.0.1','::1'].includes(location.hostname);

const basicProjectCatalog = () => [
  {key:'30m',name:'30 米',category:'短跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'决赛',maxPerClass:3,duration:5,recommended:false},
  {key:'50m',name:'50 米',category:'短跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:5,recommended:false},
  {key:'60m',name:'60 米',category:'短跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:5,recommended:false},
  {key:'100m',name:'100 米',category:'短跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:5,recommended:true},
  {key:'200m',name:'200 米',category:'短跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:5,recommended:true},
  {key:'400m',name:'400 米',category:'短跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:8,recommended:true},
  {key:'800m',name:'800 米',category:'中长跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'决赛',maxPerClass:3,duration:10,recommended:true},
  {key:'1000m',name:'1000 米',category:'中长跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'决赛',maxPerClass:3,duration:12,recommended:false},
  {key:'1500m',name:'1500 米',category:'中长跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'决赛',maxPerClass:3,duration:15,recommended:true},
  {key:'2000m',name:'2000 米',category:'中长跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'决赛',maxPerClass:3,duration:20,recommended:false},
  {key:'3000m',name:'3000 米',category:'中长跑',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'决赛',maxPerClass:3,duration:25,recommended:false},
  {key:'cross-country',name:'校园越野跑',category:'中长跑',type:'径赛',nature:'个人',resultType:'时间',venue:'校园越野路线',rounds:'决赛',maxPerClass:5,duration:40,recommended:false},
  {key:'50h',name:'50 米栏',category:'跨栏',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:8,recommended:false},
  {key:'60h',name:'60 米栏',category:'跨栏',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:8,recommended:false},
  {key:'80h',name:'80 米栏',category:'跨栏',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:8,recommended:false},
  {key:'100h',name:'100 米栏',category:'跨栏',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:8,recommended:false},
  {key:'110h',name:'110 米栏',category:'跨栏',type:'径赛',nature:'个人',resultType:'时间',venue:'主田径场',rounds:'预赛 / 决赛',maxPerClass:3,duration:8,recommended:false},
  {key:'long',name:'跳远',category:'跳跃',type:'田赛',nature:'个人',resultType:'远度',venue:'跳远区',rounds:'决赛',maxPerClass:3,duration:25,recommended:true},
  {key:'high',name:'跳高',category:'跳跃',type:'田赛',nature:'个人',resultType:'高度',venue:'跳高区',rounds:'决赛',maxPerClass:3,duration:30,recommended:true},
  {key:'stand-long',name:'立定跳远',category:'跳跃',type:'田赛',nature:'个人',resultType:'远度',venue:'立定跳远区',rounds:'决赛',maxPerClass:3,duration:20,recommended:false},
  {key:'triple',name:'三级跳远',category:'跳跃',type:'田赛',nature:'个人',resultType:'远度',venue:'跳远区',rounds:'决赛',maxPerClass:3,duration:25,recommended:false},
  {key:'shot',name:'铅球',category:'投掷',type:'田赛',nature:'个人',resultType:'远度',venue:'铅球区',rounds:'决赛',maxPerClass:3,duration:25,recommended:true},
  {key:'medicine-ball',name:'实心球',category:'投掷',type:'田赛',nature:'个人',resultType:'远度',venue:'投掷区',rounds:'决赛',maxPerClass:3,duration:20,recommended:false},
  {key:'softball',name:'垒球掷远',category:'投掷',type:'田赛',nature:'个人',resultType:'远度',venue:'投掷区',rounds:'决赛',maxPerClass:3,duration:20,recommended:false},
  {key:'discus',name:'铁饼',category:'投掷',type:'田赛',nature:'个人',resultType:'远度',venue:'铁饼区',rounds:'决赛',maxPerClass:3,duration:25,recommended:false},
  {key:'javelin',name:'标枪',category:'投掷',type:'田赛',nature:'个人',resultType:'远度',venue:'标枪区',rounds:'决赛',maxPerClass:3,duration:25,recommended:false},
  {key:'relay-100',name:'4×100 米接力',category:'接力/团体',type:'径赛',nature:'团体',resultType:'时间',teamSize:4,venue:'主田径场',rounds:'决赛',maxPerClass:4,duration:10,recommended:true},
  {key:'relay-50',name:'4×50 米接力',category:'接力/团体',type:'径赛',nature:'团体',resultType:'时间',teamSize:4,venue:'主田径场',rounds:'决赛',maxPerClass:4,duration:10,recommended:false},
  {key:'relay-400',name:'4×400 米接力',category:'接力/团体',type:'径赛',nature:'团体',resultType:'时间',teamSize:4,venue:'主田径场',rounds:'决赛',maxPerClass:4,duration:15,recommended:false},
  {key:'shuttle',name:'迎面接力',category:'接力/团体',type:'团体赛',nature:'团体',resultType:'时间',teamSize:10,venue:'足球场',rounds:'决赛',maxPerClass:10,duration:15,recommended:false},
  {key:'rope',name:'1 分钟跳绳',category:'趣味项目',type:'趣味项目',nature:'个人',resultType:'次数',venue:'篮球场',rounds:'决赛',maxPerClass:5,duration:15,recommended:false},
  {key:'tug',name:'拔河',category:'趣味项目',type:'团体赛',nature:'团体',resultType:'胜负',teamSize:10,venue:'足球场',rounds:'淘汰赛',maxPerClass:10,duration:20,recommended:false},
  {key:'pentathlon',name:'五项全能',category:'全能项目',type:'全能项目',nature:'个人',resultType:'积分',venue:'田径场各赛区',rounds:'决赛',maxPerClass:2,duration:120,recommended:false}
];

const defaultProjects = () => ['高一男子','高一女子'].flatMap((group,groupIndex)=>basicProjectCatalog().map(item=>({...item,id:`library-${groupIndex}-${item.key}`,group,enabled:item.recommended})));

const initialState = () => ({
  view:'wizard', role:'admin', wizardStep:1, maxUnlocked:1, status:'draft', activeClassId:'g1c3', registrationMode:'classes',
  workflowVersion:8,
  event:{ name:'2026 年春季田径运动会', school:'第一中学', organizer:'体育组', type:'中学田径运动会', dateStart:'2026-05-16', dateEnd:'2026-05-17', registrationEnd:'2026-05-12T18:00', venue:'学校田径场', morningStart:'08:30', morningEnd:'11:30', afternoonStart:'13:30', afternoonEnd:'16:30' },
  rules:{ maxItems:2, classLimit:3, lanes:8, interval:20, bibMode:'从最小年级起全校连续编号（001 开始）', bibStart:1, bibDigits:3, spreadClassmates:true },
  classes:[
    { id:'g1c1', grade:'高一', name:'高一（1）班', teacher:'王老师', submitted:false, students:[
      {id:'10101',name:'何天睿',gender:'男',items:['library-0-100m']},{id:'10102',name:'赵可欣',gender:'女',items:['library-1-100m','library-1-800m']},{id:'10103',name:'孙泽宇',gender:'男',items:['library-0-long']}
    ]},
    { id:'g1c3', grade:'高一', name:'高一（3）班', teacher:'李敏', submitted:false, students:[
      {id:'10301',name:'张子恒',gender:'男',items:['library-0-100m','library-0-long']},{id:'10302',name:'李若彤',gender:'女',items:['library-1-100m']},{id:'10303',name:'周昊然',gender:'男',items:['library-0-400m']},{id:'10304',name:'林雨欣',gender:'女',items:[]}
    ]},
    { id:'g1c6', grade:'高一', name:'高一（6）班', teacher:'刘芳', submitted:true, students:[
      {id:'10601',name:'邵一凡',gender:'男',items:['library-0-100m']},{id:'10602',name:'陈雨桐',gender:'女',items:['library-1-100m','library-1-long']},{id:'10603',name:'陆景然',gender:'男',items:['library-0-400m']}
    ]}
  ],
  competitionGroups:[
    {id:'高一|男',grade:'高一',gender:'男',enabled:true,maxItems:null,classLimit:null},
    {id:'高一|女',grade:'高一',gender:'女',enabled:true,maxItems:null,classLimit:null}
  ],
  projects:defaultProjects(), projectFilter:'常用', relayTeams:[], schedule:[], scheduleHistory:[], scheduleView:'timeline', scheduleDateFilter:'2026-05-16', orderbookGeneratedAt:null,
  versions:{ sourceRevision:1, scheduleRevision:0, scheduleSourceRevision:0, documentRevision:1, orderbookVersion:0, generatedSourceRevision:0, generatedScheduleRevision:0, generatedDocumentRevision:0, lastChangeReason:'初始化赛事' },
  orderbook:{ slogan:'逐梦赛场，奔向未来', officials:'', ceremony:'', includeOfficials:false, includeCeremony:false, history:[] }
});

let state = initialState();
let capabilities={validationFixtureAvailable:false,wordExportAvailable:!publicDemoMode};
const workspaceKey = 'saichengyun-guided-workspace-v7';
const legacyWorkspaceKeys = ['saichengyun-guided-workspace-v6','saichengyun-guided-workspace-v5','saichengyun-guided-workspace-v4','saichengyun-guided-workspace-v3'];

function groupId(grade,gender) { return `${grade}|${gender}`; }
function groupLabel(group) { return `${group.grade}${group.gender==='男'?'男子':group.gender==='女'?'女子':'混合'}`; }
function projectMatchesGroup(project,group) { return project.group===groupLabel(group) || project.group==='全校混合'; }
function syncCompetitionGroups() {
  const existing=new Map((state.competitionGroups||[]).map(group=>[group.id,group]));
  const grades=[...new Set(state.classes.map(item=>item.grade).filter(Boolean))];
  const includeMixed=(state.competitionGroups||[]).some(group=>group.gender==='混合');
  state.competitionGroups=grades.flatMap(grade=>(includeMixed?['男','女','混合']:['男','女']).map(gender=>{
    const id=groupId(grade,gender), saved=existing.get(id);
    return saved||{id,grade,gender,enabled:true,maxItems:gender==='混合'?null:null,classLimit:gender==='混合'?null:null};
  }));
}
function getCompetitionGroup(grade,gender) { return state.competitionGroups.find(group=>group.id===groupId(grade,gender)); }
function activeGroups() { return state.competitionGroups.filter(group=>group.enabled); }
function activeProjects() { return state.projects.filter(project=>project.enabled&&activeGroups().some(group=>projectMatchesGroup(project,group))); }
function projectCatalog() {
  const seen=new Map();
  state.projects.forEach(project=>{if(!seen.has(project.name)) seen.set(project.name,{name:project.name,key:project.key||project.name,category:project.category||project.type,type:project.type,nature:project.nature||'个人',resultType:project.resultType||'成绩',teamSize:Number(project.teamSize||1),venue:project.venue,rounds:project.rounds,maxPerClass:project.maxPerClass,duration:Number(project.duration||20),recommended:Boolean(project.recommended)});});
  return [...seen.values()];
}
function mergeProjectLibrary() {
  const templates=basicProjectCatalog(), byName=new Map(templates.map(item=>[item.name,item]));
  state.projects=state.projects.map(project=>({...byName.get(project.name),...project,category:project.category||byName.get(project.name)?.category||project.type,nature:project.nature||byName.get(project.name)?.nature||'个人',resultType:project.resultType||byName.get(project.name)?.resultType||'成绩',duration:Number(project.duration||byName.get(project.name)?.duration||20)}));
  activeGroups().forEach(group=>templates.forEach(item=>{if(!groupProject(group,item.name)) state.projects.push({...item,id:`library-${Date.now()}-${Math.random().toString(16).slice(2)}`,group:groupLabel(group),enabled:item.recommended});}));
}
function groupProject(group,name) { return state.projects.find(project=>projectMatchesGroup(project,group)&&project.name===name); }
function sourceRevision() { return Number(state.versions?.sourceRevision||1); }
function scheduleRevision() { return Number(state.versions?.scheduleRevision||0); }
function scheduleIsStale() { return Boolean(state.schedule.length && Number(state.versions.scheduleSourceRevision||0)!==sourceRevision()); }
function canRestoreFixtureSchedule() {
  return Boolean(
    state.fixtureVersion
    && state.schedule.length
    && state.schedule.every(item=>item.sourceConfirmed)
    && /载入 2025 年真实验收数据|恢复去年原始编排/.test(state.versions?.lastChangeReason||'')
  );
}
function orderbookIsStale() {
  return Boolean(state.orderbookGeneratedAt && (Number(state.versions.generatedSourceRevision||0)!==sourceRevision() || Number(state.versions.generatedScheduleRevision||0)!==scheduleRevision() || Number(state.versions.generatedDocumentRevision||0)!==Number(state.versions.documentRevision||1)));
}
function touchSource(reason) {
  state.versions.sourceRevision=sourceRevision()+1;
  state.versions.lastChangeReason=reason;
}
function touchSchedule(reason) {
  state.versions.scheduleRevision=scheduleRevision()+1;
  state.versions.lastChangeReason=reason;
}
function touchDocument(reason) {
  state.versions.documentRevision=Number(state.versions.documentRevision||1)+1;
  state.versions.lastChangeReason=reason;
}
function workflowStepFromLegacy(step) {
  if(step<=2) return step;
  if(step<=4) return 3;
  if(step<=6) return 4;
  if(step===7) return 5;
  return 6;
}

function restoreWorkspace() {
  try {
    const saved = JSON.parse(localStorage.getItem(workspaceKey) || legacyWorkspaceKeys.map(key=>localStorage.getItem(key)).find(Boolean) || 'null');
    if (!saved) return;
    state = { ...state, ...saved, event:{...state.event,...saved.event}, rules:{...state.rules,...saved.rules}, orderbook:{...state.orderbook,...saved.orderbook} };
    state.versions={...initialState().versions,...saved.versions};
    const savedWorkflowVersion=Number(saved.workflowVersion||3);
    if(savedWorkflowVersion<4) {
      state.wizardStep=workflowStepFromLegacy(Number(saved.wizardStep||1));
      state.maxUnlocked=workflowStepFromLegacy(Number(saved.maxUnlocked||1));
    }
    state.schedule=(state.schedule||[]).map((item,index)=>({...item,id:item.id||`schedule-${item.projectId||index}-${index+1}`,date:item.date||state.event.dateStart,time:String(item.time||'').match(/\d{2}:\d{2}/)?.[0]||'08:30'}));
    state.scheduleHistory=state.scheduleHistory||[]; state.scheduleView=state.scheduleView||'timeline'; state.scheduleDateFilter=state.scheduleDateFilter||state.event.dateStart; state.relayTeams=state.relayTeams||[];
    state.orderbook.history=state.orderbook.history||[];
    syncCompetitionGroups();
    if(savedWorkflowVersion<6) mergeProjectLibrary();
    if(savedWorkflowVersion<8&&state.fixtureVersion) state.scheduleView='list';
    state.workflowVersion=8;
    if(scheduleIsStale()&&canRestoreFixtureSchedule()) {
      state.versions.scheduleSourceRevision=sourceRevision();
      state.versions.lastChangeReason='恢复去年原始编排';
      localStorage.setItem(workspaceKey,JSON.stringify(state));
    }
  } catch {}
}
function saveWorkspace() {
  localStorage.setItem(workspaceKey, JSON.stringify(state));
  updateChrome();
}
function getClass(id=state.activeClassId) { return state.classes.find(item => item.id === id); }
function getProject(id) { return state.projects.find(item => item.id === id); }
function classStats(classInfo) {
  const registered = classInfo.students.filter(student => student.items.length).length;
  const entries = classInfo.students.reduce((sum,student) => sum + student.items.length, 0);
  return { registered, entries, total:classInfo.students.length, percent:Math.round(registered / Math.max(classInfo.students.length,1) * 100) };
}
function totals() {
  return state.classes.reduce((sum,classInfo) => {
    const stats=classStats(classInfo); sum.students+=stats.total; sum.registered+=stats.registered; sum.entries+=stats.entries; if(classInfo.submitted) sum.submitted++; return sum;
  }, {students:0,registered:0,entries:0,submitted:0});
}
function statusMeta() {
  if(orderbookIsStale()) return ['秩序册需更新','warning'];
  if(scheduleIsStale()) return ['编排需更新','warning'];
  return ({ draft:['筹备中','draft'], registration:['报名开放中','open'], closed:['报名已关闭','closed'], scheduled:['编排已完成','ready'], orderbook:['秩序册已生成','ready'] })[state.status] || ['筹备中','draft'];
}
function registrationEditable() { return state.status === 'registration'; }
function eligibleProjects(classInfo,student) {
  const group=getCompetitionGroup(classInfo.grade,student.gender);
  if(!group?.enabled) return [];
  return state.projects.filter(project => project.enabled && projectMatchesGroup(project,group));
}
function classProjectCount(classInfo, projectId) { return classInfo.students.filter(student => student.items.includes(projectId)).length; }
function projectLabel(project) { return project ? `${project.group} · ${project.name}` : '已停用项目'; }
function formatDate(value) {
  if (!value) return '未设置';
  const date = new Date(value); if (Number.isNaN(date.getTime())) return value;
  return `${date.getFullYear()} 年 ${date.getMonth()+1} 月 ${date.getDate()} 日`;
}
const chineseGrades={ '一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9 };
function gradeRank(classInfo) {
  const text=`${classInfo.grade||''}${classInfo.name||''}`;
  const numeric=text.match(/(^|\D)([1-9])0?\d/); if(numeric) return Number(numeric[2]);
  const high=text.match(/高([一二三123])/); if(high) return 9+(chineseGrades[high[1]]||Number(high[1])||1);
  const grade=text.match(/([一二三四五六七八九])年级/); return grade?chineseGrades[grade[1]]:99;
}
function sortedClasses() { return [...state.classes].sort((a,b)=>gradeRank(a)-gradeRank(b)||a.name.localeCompare(b.name,'zh-CN')); }
function assignBibs() {
  let sequence=Math.max(1,Number(state.rules.bibStart||1));
  const first=sequence, digits=Math.max(3,Number(state.rules.bibDigits||3));
  sortedClasses().forEach(classInfo=>[...classInfo.students].sort((a,b)=>String(a.id).localeCompare(String(b.id),'zh-CN',{numeric:true})).forEach(student=>{
    if(student.items.length) student.bib=String(sequence++).padStart(digits,'0'); else delete student.bib;
  }));
  return {first,count:sequence-first,last:sequence-1};
}
function scheduleTime(item) { return String(item.time||'').match(/\d{2}:\d{2}/)?.[0] || '08:30'; }
function scheduleDate(item) { return item.date || state.event.dateStart; }
function toast(message) {
  const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600);
}
function setCrumb(title) { $('#crumb').innerHTML=`<span>${state.role==='admin'?'运动会筹备':'班主任报名'}</span><i>/</i><b>${title}</b>`; }
function pageHeading(kicker,title,description,actions='') {
  return `<header class="page-heading"><div><p>${kicker}</p><h1>${title}</h1><span>${description}</span></div>${actions?`<div class="heading-actions">${actions}</div>`:''}</header>`;
}

const steps = ['赛事信息','年级班级','项目与规则','开放报名','编排调整','生成秩序册'];
function wizardStepper() {
  return `<section class="wizard-stepper" aria-label="办赛步骤">${steps.map((label,index)=>{
    const step=index+1, unlocked=step<=state.maxUnlocked, done=step<state.maxUnlocked || (step===6 && state.status==='orderbook'&&!orderbookIsStale());
    return `<button class="wizard-node ${state.wizardStep===step?'active':''} ${done?'done':''}" data-step="${step}" ${unlocked?'':'disabled'}><i>${done?'✓':step}</i><span>${label}</span></button>`;
  }).join('')}</section>`;
}
function stepShell(title,hint,body,footer='') {
  return `<section class="step-card"><header class="step-card-head"><div><span>第 ${state.wizardStep} 步，共 6 步</span><h2>${title}</h2><p>${hint}</p></div><em class="workflow-status ${statusMeta()[1]}">${statusMeta()[0]}</em></header><div class="step-body">${body}</div>${footer?`<footer class="step-footer">${footer}</footer>`:''}</section>`;
}
function backNext(back=true,nextLabel='保存并继续',nextAction='next-step') {
  return `${back?'<button class="secondary-button" data-action="previous-step">← 上一步</button>':'<span></span>'}<button class="primary-button" data-action="${nextAction}">${nextLabel} →</button>`;
}

function renderStep1() {
  return stepShell('先确定时间和办赛范围','默认只显示体育老师每次都要填写的内容；每天的比赛时段会直接用于自动排程。',`
    ${capabilities.validationFixtureAvailable?`<section class="validation-fixture-card"><div><i>2025</i><span><b>载入第 17 届校运会真实验收数据</b><small>14 个班级 · 112 名运动员 · 78 个日程/分组项目 · 仅本机可用</small></span></div><button type="button" class="primary-button" data-action="load-2025-fixture">载入并开始检查</button></section>`:''}
    ${state.validation?.athletes===112?`<section class="fixture-loaded"><i>✓</i><span><b>已载入去年真实赛事</b><small>自动对账通过：小学部 ${state.validation.elementary} 人、初中部 ${state.validation.middle} 人；男 ${state.validation.male} 人、女 ${state.validation.female} 人；号码 001—112 连续。</small></span></section>`:''}
    <form id="eventForm" class="guided-form">
      <label class="wide">运动会名称<input name="name" required value="${esc(state.event.name)}" /></label>
      <label>学校名称<input name="school" required value="${esc(state.event.school)}" /></label>
      <label>主办部门<input name="organizer" value="${esc(state.event.organizer)}" /></label>
      <label>运动会类型<select name="type"><option ${state.event.type==='中学田径运动会'?'selected':''}>中学田径运动会</option><option ${state.event.type==='小学田径运动会'?'selected':''}>小学田径运动会</option><option ${state.event.type==='综合校运会'?'selected':''}>综合校运会</option></select></label>
      <label>比赛地点<input name="venue" required value="${esc(state.event.venue)}" /></label>
      <label>开始日期<input name="dateStart" type="date" required value="${esc(state.event.dateStart)}" /></label>
      <label>结束日期<input name="dateEnd" type="date" required value="${esc(state.event.dateEnd)}" /></label>
      <label>报名截止<input name="registrationEnd" type="datetime-local" required value="${esc(state.event.registrationEnd)}" /></label>
      <div class="time-range wide"><span>每日比赛时段</span><label>上午开始<input name="morningStart" type="time" required value="${esc(state.event.morningStart)}" /></label><label>上午结束<input name="morningEnd" type="time" required value="${esc(state.event.morningEnd)}" /></label><label>下午开始<input name="afternoonStart" type="time" required value="${esc(state.event.afternoonStart)}" /></label><label>下午结束<input name="afternoonEnd" type="time" required value="${esc(state.event.afternoonEnd)}" /></label></div>
    </form>`, backNext(false));
}
function classRows() {
  return state.classes.map((classInfo,index)=>`<article class="setup-row"><span class="class-badge">${esc(classInfo.grade.slice(-1))}</span><div><b>${esc(classInfo.name)}</b><small>班主任：${esc(classInfo.teacher || '待填写')} · ${classInfo.students.length} 名学生</small></div><em>${classStats(classInfo).entries} 个报项</em><button class="row-button" data-edit-class="${index}">编辑</button><button class="icon-danger" data-delete-class="${index}" title="删除班级">×</button></article>`).join('');
}
function renderStep2() {
  return stepShell('设置年级、男女组和班级','先确定哪些年级和性别参赛，再生成班级。学生姓名仍可留给班主任报名时输入。',`
    <div class="choice-banner"><div><i>推荐</i><b>号码从最小年级开始，按 001 连续编号</b><p>号码只分配给实际报名学生；后续增减运动员会自动提示编排和秩序册需要更新。</p></div><button class="secondary-button" data-action="batch-classes">批量生成班级</button></div>
    <div class="section-title"><div><h3>参赛竞赛组</h3><p>项目将在下一步按竞赛组分配</p></div></div>
    <div class="group-toggle-grid">${state.competitionGroups.map(group=>`<button class="group-toggle ${group.enabled?'active':''}" data-toggle-group="${esc(group.id)}"><i>${group.enabled?'✓':'○'}</i><span><b>${esc(groupLabel(group))}</b><small>${group.enabled?'参加本届运动会':'本届不参赛'}</small></span><em>${group.enabled?'已启用':'未启用'}</em></button>`).join('')}</div>
    <div class="section-title"><div><h3>参赛班级</h3><p>当前 ${state.classes.length} 个班级</p></div><div class="section-actions"><button class="secondary-button small" data-action="open-import">导入名单（CSV）</button><button class="primary-button small" data-action="new-class">+ 添加班级</button></div></div>
    <div class="setup-list">${classRows()}</div>
    <details class="advanced-box"><summary>号码与名单高级设置</summary><div class="advanced-grid"><label>起始号码<input id="bibStart" type="number" min="1" value="${state.rules.bibStart}" /></label><label>号码位数<select id="bibDigits"><option value="3" ${Number(state.rules.bibDigits)===3?'selected':''}>3 位（001）</option><option value="4" ${Number(state.rules.bibDigits)===4?'selected':''}>4 位（0001）</option></select></label></div><p>正式版会支持 Excel 字段映射；当前 CSV 表头为“学号、姓名、班级、性别”，导入不是开放报名的前置条件。</p><button class="text-button" data-action="download-template">下载示例模板</button></details>`, backNext());
}
function projectMatrix() {
  const all=projectCatalog(), filter=state.projectFilter||'常用', catalog=filter==='全部'?all:filter==='常用'?all.filter(item=>item.recommended):all.filter(item=>item.category===filter), groups=state.competitionGroups;
  return `<div class="matrix-wrap"><table class="project-matrix"><thead><tr><th>竞赛组</th>${catalog.map(item=>`<th><b>${esc(item.name)}</b><small>${esc(item.nature)} · ${esc(item.resultType)}</small></th>`).join('')}</tr></thead><tbody>${groups.map(group=>`<tr class="${group.enabled?'':'disabled-row'}"><th><b>${esc(groupLabel(group))}</b><small>${group.enabled?'可报名':'未参赛'}</small></th>${catalog.map(item=>{const project=groupProject(group,item.name),enabled=Boolean(group.enabled&&project?.enabled);return `<td><button class="matrix-check ${enabled?'selected':''}" data-matrix-group="${esc(group.id)}" data-matrix-project="${esc(item.name)}" ${group.enabled?'':'disabled'} title="${enabled?'点击取消':'点击允许'}${esc(groupLabel(group))}报名${esc(item.name)}">${enabled?'✓':'+'}</button></td>`;}).join('')}</tr>`).join('')}</tbody></table>${catalog.length?'':'<div class="empty-inline">这个分类还没有项目，可点击“新增项目”自行创建。</div>'}</div>`;
}
function groupRules() {
  return `<div class="group-rule-list">${activeGroups().filter(group=>group.gender!=='混合').map(group=>`<article><span><b>${esc(groupLabel(group))}</b><small>${state.projects.filter(item=>item.enabled&&projectMatchesGroup(item,group)).length} 个可报项目</small></span><label>每人限报<input type="number" min="1" max="8" value="${group.maxItems||state.rules.maxItems}" data-group-max="${esc(group.id)}" />项</label><label>单项每班<input type="number" min="1" max="20" value="${group.classLimit||state.rules.classLimit}" data-group-class-limit="${esc(group.id)}" />人</label></article>`).join('')}</div>`;
}
function renderStep3() {
  return stepShell('分配项目并设置报名规则','先用矩阵决定每个竞赛组可以报什么，再设置全局规则；特殊组别可以单独覆盖限额。',`
    <div class="template-strip"><div><span>项目库</span><b>${projectCatalog().length} 个基础与特色项目</b><small>按类别查看并勾选；自定义项目也会进入项目库，供各竞赛组复用。</small></div><div class="section-actions"><button class="secondary-button" data-action="apply-template">恢复常用模板</button><button class="primary-button small" data-action="new-project">+ 新增自定义项目</button></div></div>
    <div class="section-title"><div><h3>竞赛组 × 比赛项目</h3><p>管理员调整后，班主任端立即同步</p></div></div>
    <div class="project-filter-bar">${['常用','短跑','中长跑','跨栏','跳跃','投掷','接力/团体','趣味项目','全能项目','全部'].map(filter=>`<button class="${state.projectFilter===filter?'active':''}" data-project-filter="${filter}">${filter}</button>`).join('')}</div>
    ${projectMatrix()}
    <div class="section-title"><div><h3>常用报名与编排规则</h3><p>高级参数不会打断当前办赛流程</p></div></div>
    <form id="rulesForm" class="rule-form">
      <label><span>每名学生最多报几项</span><div><input name="maxItems" type="number" min="1" max="8" value="${state.rules.maxItems}" /><em>项</em></div><small>接力暂按普通项目计算</small></label>
      <label><span>每班每个项目最多几人</span><div><input name="classLimit" type="number" min="1" max="20" value="${state.rules.classLimit}" /><em>人</em></div><small>单个项目可覆盖此数值</small></label>
      <label><span>田径场有几条跑道</span><div><input name="lanes" type="number" min="4" max="10" value="${state.rules.lanes}" /><em>道</em></div><small>用于径赛自动分组分道</small></label>
      <label><span>兼项最短间隔</span><div><input name="interval" type="number" min="0" max="120" value="${state.rules.interval}" /><em>分钟</em></div><small>生成日程时自动提示冲突</small></label>
    </form>
    <details class="advanced-box"><summary>按竞赛组单独设置限报</summary>${groupRules()}</details>`, backNext());
}
function readinessRows() {
  const groups=activeGroups(), uncovered=groups.filter(group=>!state.projects.some(project=>project.enabled&&projectMatchesGroup(project,group)));
  return [
    ['运动会信息',`${state.event.name} · ${formatDate(state.event.dateStart)}`,Boolean(state.event.name&&state.event.dateStart&&state.event.dateEnd)],
    ['参赛班级',`${state.classes.length} 个班级`,state.classes.length>0],
    ['参赛竞赛组',`${groups.length} 个组别`,groups.length>0],
    ['项目分配',uncovered.length?`${uncovered.map(groupLabel).join('、')}尚无项目`:`${activeProjects().length} 个组别项目`,uncovered.length===0&&activeProjects().length>0],
    ['报名规则',`每人默认限报 ${state.rules.maxItems} 项`,state.rules.maxItems>0]
  ].map(item=>`<div class="ready-row"><i>${item[2]?'✓':'!'}</i><span><b>${item[0]}</b><small>${esc(item[1])}</small></span><em>${item[2]?'已完成':'需补充'}</em></div>`).join('');
}
function readinessIssues() {
  const issues=[];
  if(!state.event.name||!state.event.school||!state.event.dateStart||!state.event.dateEnd) issues.push('赛事基本信息不完整');
  if(!state.classes.length) issues.push('还没有参赛班级');
  if(!activeGroups().length) issues.push('还没有启用竞赛组');
  const uncovered=activeGroups().filter(group=>!state.projects.some(project=>project.enabled&&projectMatchesGroup(project,group)));
  if(uncovered.length) issues.push(`${uncovered.map(groupLabel).join('、')}还没有可报项目`);
  return issues;
}
function applyCommonTemplate() {
  state.projects=activeGroups().flatMap(group=>basicProjectCatalog().map((item,index)=>({...item,id:`tpl-${group.grade}-${group.gender}-${index}-${Date.now()}`,group:groupLabel(group),enabled:item.recommended})));
  touchSource('恢复常用田径项目模板');
}
function registrationMetrics() {
  const total=totals();
  return `<section class="metric-strip"><div><span>已提交班级</span><b>${total.submitted}<small> / ${state.classes.length}</small></b></div><div><span>已报名学生</span><b>${total.registered}<small> / ${total.students}</small></b></div><div><span>报名人次</span><b>${total.entries}</b></div><div><span>待提交班级</span><b>${state.classes.length-total.submitted}</b></div></section>`;
}
function classCards() {
  return `<div class="class-grid">${state.classes.map(classInfo=>{const stats=classStats(classInfo);return `<article class="class-card"><header><div><b>${esc(classInfo.name)}</b><span>${esc(classInfo.teacher)}</span></div><em class="status ${classInfo.submitted?'ok':'pending'}">${classInfo.submitted?'已提交':'未提交'}</em></header><strong>${stats.registered}<small> / ${stats.total} 人已报名</small></strong><p>${stats.entries} 个报项</p><div><i style="width:${stats.percent}%"></i></div><footer><span>${stats.percent}%</span><button class="text-button" data-class-id="${classInfo.id}">查看 / 代报名 →</button></footer></article>`;}).join('')}</div>`;
}
function renderStep4() {
  const open=state.status==='registration', closed=['closed','scheduled','orderbook'].includes(state.status);
  if(state.status==='draft') return stepShell('检查后开放班主任报名','项目、组别和规则会成为班主任端唯一可用的报名范围。',`
    <div class="launch-layout"><div class="ready-list">${readinessRows()}</div><aside class="teacher-entry-preview"><span>班主任入口预览</span><h3>${esc(state.event.name)}</h3><p>选择班级 → 输入独立密码 → 输入学生姓名 → 选择项目 → 提交</p><div><b>账号方式</b><code>每班独立</code></div><small>当前原型用“切换端口”体验；正式版不使用统一默认密码。</small></aside></div>`, `<button class="secondary-button" data-action="previous-step">← 上一步</button><button class="primary-button glow" data-action="open-registration">检查并开放报名 →</button>`);
  return stepShell(open?'报名正在进行':'报名已经关闭',open?'体育老师只需盯住未提交班级，必要时进入任意班级代报名。':'班主任端已经只读；如发现遗漏可以重新开放，旧编排会自动标记失效。',`
    <div class="registration-state ${open?'is-open':'is-closed'}"><span><i></i>${open?'班主任报名入口已开放':'班主任报名入口已关闭'}</span><p>${open?`截止时间：${formatDate(state.event.registrationEnd)}`:'现有报名数据已经锁定，可进入编排。'}</p>${open?'<button class="secondary-button" data-action="switch-teacher">预览班主任端</button>':'<button class="secondary-button" data-action="reopen-registration">重新开放报名</button>'}</div>
    ${registrationMetrics()}${classCards()}`, `<button class="secondary-button" data-action="previous-step">← 返回设置</button>${open?'<button class="danger-button" data-action="ask-close-registration">确认报名结束</button>':closed?'<button class="primary-button" data-action="go-schedule">进入编排调整 →</button>':''}`);
}
function timeToMinutes(time) { const [hour,minute]=String(time).split(':').map(Number); return (hour||0)*60+(minute||0); }
function minutesToTime(minutes) { return `${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`; }
function scheduleDuration(item) { return Number(item.duration||getProject(item.projectId)?.duration||20); }
function scheduleEnd(item) { return timeToMinutes(scheduleTime(item))+scheduleDuration(item); }
function scheduleParticipants(item) { return item.athletes.flatMap(athlete=>athlete.members?.length?athlete.members:[athlete]); }
function scheduleItemLabel(item) { return `${item.group}${item.projectName}${item.heatName==='决赛'?'':`·${item.heatName}`}`; }
function eventDates() {
  const result=[], start=new Date(`${state.event.dateStart}T00:00:00`), end=new Date(`${state.event.dateEnd}T00:00:00`);
  if(Number.isNaN(start.getTime())||Number.isNaN(end.getTime())) return [state.event.dateStart];
  for(let date=new Date(start);date<=end&&result.length<10;date.setDate(date.getDate()+1)) result.push(`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`);
  return result.length?result:[state.event.dateStart];
}
function detectScheduleConflicts() {
  const conflicts=[];
  const validDates=new Set(eventDates()), morning=[timeToMinutes(state.event.morningStart),timeToMinutes(state.event.morningEnd)], afternoon=[timeToMinutes(state.event.afternoonStart),timeToMinutes(state.event.afternoonEnd)];
  state.schedule.forEach(item=>{
    const start=timeToMinutes(scheduleTime(item)), end=scheduleEnd(item), insideSession=(start>=morning[0]&&end<=morning[1])||(start>=afternoon[0]&&end<=afternoon[1]);
    if(!validDates.has(scheduleDate(item))||!insideSession||item.overflow) conflicts.push({type:'session',severity:'high',title:'超出比赛时段',ids:[item.id],date:scheduleDate(item),time:scheduleTime(item),events:[scheduleItemLabel(item)],reason:`${scheduleItemLabel(item)}安排在 ${formatDate(scheduleDate(item))} ${scheduleTime(item)}，预计 ${scheduleDuration(item)} 分钟，超出了设置的比赛日期或上、下午时段。`,suggestion:'将项目移入有效比赛日，并确保结束时间不晚于当前时段。'});
  });
  state.schedule.forEach((item,index)=>state.schedule.slice(index+1).forEach(other=>{
    if(scheduleDate(item)!==scheduleDate(other)) return;
    const startA=timeToMinutes(scheduleTime(item)),endA=scheduleEnd(item),startB=timeToMinutes(scheduleTime(other)),endB=scheduleEnd(other),overlap=Math.min(endA,endB)-Math.max(startA,startB),gap=endA<=startB?startB-endA:endB<=startA?startA-endB:0;
    const historicalPair=item.sourceConfirmed&&other.sourceConfirmed&&state.fixtureVersion;
    if(item.venue===other.venue && overlap>0 && !historicalPair) conflicts.push({type:'venue',severity:'high',title:'场地时间重叠',ids:[item.id,other.id],date:scheduleDate(item),time:`${scheduleTime(item)} / ${scheduleTime(other)}`,events:[scheduleItemLabel(item),scheduleItemLabel(other)],reason:`${item.venue}的两个项目有 ${overlap} 分钟重叠：${scheduleItemLabel(item)}预计 ${scheduleDuration(item)} 分钟，${scheduleItemLabel(other)}预计 ${scheduleDuration(other)} 分钟。`,suggestion:'拖动其中一个项目，或在精确列表中更换场地、日期或时间。'});
    const participantsA=new Map(scheduleParticipants(item).map(athlete=>[`${athlete.className}|${athlete.name}`,athlete]));
    const same=scheduleParticipants(other).find(athlete=>participantsA.has(`${athlete.className}|${athlete.name}`));
    if(same && !historicalPair && gap<state.rules.interval) conflicts.push({type:'athlete',severity:'high',title:'运动员兼项间隔不足',ids:[item.id,other.id],date:scheduleDate(item),time:`${scheduleTime(item)} / ${scheduleTime(other)}`,events:[scheduleItemLabel(item),scheduleItemLabel(other)],reason:`${same.className}${same.name}同时参加这两个项目，按预计结束时间计算仅间隔 ${gap} 分钟，少于规则要求的 ${state.rules.interval} 分钟。`,suggestion:`至少错开 ${state.rules.interval-gap} 分钟；优先调整人数较少或场地更灵活的项目。`});
  }));
  return conflicts;
}
function timelineSlots() {
  const result=[], ranges=[[timeToMinutes(state.event.morningStart),timeToMinutes(state.event.morningEnd)],[timeToMinutes(state.event.afternoonStart),timeToMinutes(state.event.afternoonEnd)]];
  ranges.forEach(([start,end])=>{for(let minutes=start;minutes<=end;minutes+=5) result.push(minutesToTime(minutes));}); return result;
}
function timelineBoard() {
  const activeDate=state.scheduleDateFilter||state.event.dateStart;
  const venues=[...new Set(state.schedule.map(item=>item.venue))];
  const conflicts=detectScheduleConflicts(), byItem=new Map();
  conflicts.forEach(conflict=>conflict.ids.forEach(id=>byItem.set(id,[...(byItem.get(id)||[]),conflict])));
  return `<div class="schedule-date-tabs">${eventDates().map(date=>`<button class="${date===activeDate?'active':''}" data-schedule-date-filter="${date}">${formatDate(date)}</button>`).join('')}</div><div class="timeline-help"><span><i>↕</i>按住项目卡片，拖到需要的时间和场地</span><small>当前显示 ${formatDate(activeDate)}；每格 5 分钟，拖到已有项目上会自动交换。</small></div><div class="timeline-scroll"><div class="timeline-board" style="--venue-count:${venues.length}"><div class="timeline-corner">时间</div>${venues.map(venue=>`<div class="timeline-venue">${esc(venue)}</div>`).join('')}${timelineSlots().map(time=>`<div class="timeline-label">${time}</div>${venues.map(venue=>{const items=state.schedule.filter(item=>scheduleDate(item)===activeDate&&scheduleTime(item)===time&&item.venue===venue);return `<div class="timeline-slot" data-drop-date="${activeDate}" data-drop-time="${time}" data-drop-venue="${esc(venue)}">${items.map(item=>{const itemConflicts=byItem.get(item.id)||[],hint=itemConflicts.map(conflict=>`${conflict.title}：${conflict.reason}`).join('\n');return `<article class="draggable-event ${item.type==='田赛'?'field-event':''} ${itemConflicts.length?'has-conflict':''}" draggable="true" data-schedule-id="${item.id}" title="${esc(hint||'拖动调整时间；精确列表可修改日期')}"><b>${esc(item.projectName)} · ${esc(item.heatName)}</b><small>${esc(item.group)} · ${item.athletes.length} ${item.nature==='团体'?'队':'人'}</small>${itemConflicts.length?`<em class="event-conflict-badge">! ${esc(itemConflicts[0].title)}</em>`:''}<i>⠿</i></article>`;}).join('')}</div>`;}).join('')}`).join('')}</div></div>`;
}
function scheduleListEditor() {
  const venues=[...new Set(activeProjects().map(item=>item.venue))];
  const byItem=new Map(); detectScheduleConflicts().forEach(conflict=>conflict.ids.forEach(id=>byItem.set(id,[...(byItem.get(id)||[]),conflict])));
  return `<div class="schedule-list editor">${[...state.schedule].sort((a,b)=>scheduleDate(a).localeCompare(scheduleDate(b))||scheduleTime(a).localeCompare(scheduleTime(b))).map(item=>{const itemConflicts=byItem.get(item.id)||[];return `<article class="${itemConflicts.length?'has-conflict-row':''}"><span class="drag-handle">⠿</span><input type="date" value="${scheduleDate(item)}" min="${state.event.dateStart}" max="${state.event.dateEnd}" data-schedule-date="${item.id}" /><input type="time" step="300" value="${scheduleTime(item)}" data-schedule-time="${item.id}" /><span><b>${esc(item.projectName)} · ${esc(item.heatName)}</b><small>${esc(item.group)} · 号码 ${item.athletes.map(a=>a.bib).join('、')}</small>${itemConflicts.map(conflict=>`<strong class="inline-conflict">${esc(conflict.title)}：${esc(conflict.reason)}</strong>`).join('')}</span><select data-schedule-venue="${item.id}">${venues.map(venue=>`<option ${item.venue===venue?'selected':''}>${esc(venue)}</option>`).join('')}</select><em>${item.athletes.length} ${item.nature==='团体'?'队':'人'}</em></article>`;}).join('')}</div>`;
}
function conflictOverview(conflicts) {
  if(!conflicts.length) return '';
  return `<section class="schedule-conflict-panel"><header><i>!</i><span><b>发现 ${conflicts.length} 个必须处理的编排冲突</b><small>系统已标出具体项目、原因和建议；处理完成后才能确认编排。</small></span><button class="conflict-button" data-action="show-conflicts">集中查看</button></header><div>${conflicts.map((conflict,index)=>`<article data-conflict-type="${conflict.type}"><em>${index+1}</em><span><b>${esc(conflict.title)} · ${esc(conflict.events.join(' ↔ '))}</b><small>${formatDate(conflict.date)} ${esc(conflict.time)} · ${esc(conflict.reason)}</small><p>建议：${esc(conflict.suggestion)}</p></span></article>`).join('')}</div></section>`;
}
function schedulePreview() {
  if (!state.schedule.length) return `<div class="empty-state"><i>↯</i><h3>还没有生成编排</h3><p>系统会按项目、跑道数和班级分散原则自动分组，并依次安排时间。</p><button class="primary-button" data-action="generate-schedule">一键生成编排</button></div>`;
  const conflicts=detectScheduleConflicts(), bibs=state.classes.flatMap(item=>item.students).filter(item=>item.bib).map(item=>item.bib);
  return `${scheduleIsStale()?`<div class="stale-banner"><i>!</i><span><b>报名或项目已经变化，这份编排不能继续使用</b><small>最近变化：${esc(state.versions.lastChangeReason)}。请重新自动编排，再进行人工调整。</small></span><button class="primary-button small" data-action="generate-schedule">重新生成编排</button></div>`:''}<div class="schedule-summary"><div><b>${state.schedule.length}</b><span>个项目/组次</span></div><div><b>${bibs[0]||String(state.rules.bibStart).padStart(state.rules.bibDigits,'0')} - ${bibs.at(-1)||String(state.rules.bibStart).padStart(state.rules.bibDigits,'0')}</b><span>连续号码范围</span></div><div class="${conflicts.length?'warn':''}"><b>${conflicts.length}</b><span>个待处理冲突</span></div></div>
  ${conflictOverview(conflicts)}<div class="schedule-toolbar"><div class="tab-bar compact-tabs"><button class="${state.scheduleView==='timeline'?'active':''}" data-schedule-view="timeline">拖动时间轴</button><button class="${state.scheduleView==='list'?'active':''}" data-schedule-view="list">精确列表</button></div><div>${conflicts.length?`<button class="conflict-button" data-action="show-conflicts">! 查看 ${conflicts.length} 个冲突</button>`:'<span class="all-clear">✓ 当前无冲突</span>'}<button class="secondary-button small" data-action="undo-schedule" ${state.scheduleHistory.length?'':'disabled'}>撤销调整</button></div></div>
  ${state.scheduleView==='list'?scheduleListEditor():timelineBoard()}`;
}
function renderStep5() {
  if(state.status==='registration'||state.status==='draft') return stepShell('报名关闭后才能开始编排','这是为了保证号码、分组和道次不会在班主任仍然修改报名时持续变化。',`<div class="gate-panel"><i>4</i><span><h3>请先完成并关闭报名</h3><p>返回上一步检查班级提交情况；关闭后可以重新开放，但旧编排会自动失效。</p></span></div>`,`<button class="secondary-button" data-action="previous-step">← 返回报名</button>`);
  const conflicts=detectScheduleConflicts(), stale=scheduleIsStale();
  const footerAction=conflicts.length
    ? '<button class="primary-button" disabled>请先处理冲突 →</button>'
    : stale
      ? `<button class="primary-button" data-action="${canRestoreFixtureSchedule()?'restore-fixture-schedule':'generate-schedule'}">${canRestoreFixtureSchedule()?'恢复去年原始编排并继续':'重新生成编排'} →</button>`
      : '<button class="primary-button" data-action="confirm-schedule">确认编排并继续 →</button>';
  return stepShell('自动生成底稿，再按现场情况调整','系统按日期和每日时段排程；老师可以拖动，也可以在精确列表中修改日期、时间和场地。',`
    <div class="engine-note"><i>✦</i><div><b>自动结果只是底稿</b><p>${state.rules.lanes} 条跑道 · 兼项间隔 ${state.rules.interval} 分钟 · ${eventDates().length} 个比赛日 · 号码从 ${String(state.rules.bibStart).padStart(state.rules.bibDigits,'0')} 开始</p></div><button class="secondary-button" data-action="generate-schedule">${state.schedule.length?'重新自动编排':'开始计算'}</button></div>
    ${schedulePreview()}`, `<button class="secondary-button" data-action="previous-step">← 返回报名</button>${footerAction}`);
}
function orderbookSections() {
  const total=totals();
  return [
    ['活动方案与特定规则','根据赛事信息和报名规则自动形成，可继续编辑'],
    ['代表队人数统计表',`${state.classes.length} 个班级 · ${total.registered} 名运动员`],
    ['项目人数统计表',`${activeProjects().length} 个组别项目 · ${total.entries} 个报项`],
    ['代表队名单','按最小年级、班级、男女组排列，包含号码和报项'],
    ['竞赛日程表',`${state.schedule.length} 个项目/组次，分径赛与田赛`],
    ['竞赛分组表',`含时间、号码、姓名、班级以及径赛道次`],
    ['工作人员与开闭幕式资料',state.orderbook.includeOfficials||state.orderbook.includeCeremony?'已加入老师补充的资料':'可选，暂不加入']
  ].map((item,index)=>`<article><i>${index+1}</i><span><b>${item[0]}</b><small>${item[1]}</small></span><em>已就绪</em></article>`).join('');
}
function preMeetDocumentCenter(canDownload) {
  const documents=[
    ['checkin','检录表','按每个组次分页，含道次/序号、号码、姓名、班级、到场状态和签字栏',`${state.schedule.length} 页`],
    ['records','比赛记录表','根据径赛、田赛、团体赛及成绩类型自动生成对应填写栏',`${state.schedule.length} 页`],
    ['schedule-sheet','竞赛日程表','按日期、时间、组别和场地汇总，供裁判与工作人员张贴使用','1 份'],
    ['bib-roster','号码与运动员名单','按最小年级和班级连续编号，包含学生全部报项',`${totals().registered} 人`]
  ];
  return `<section class="document-center"><header><div><span>赛前表册中心</span><h3>秩序册生成后，一次下载现场需要的全部表格</h3><p>所有表格与当前报名、号码和编排版本绑定；数据变化后会自动禁止下载，避免现场拿错版本。</p></div><em>${canDownload?'当前版本可下载':'请先生成有效秩序册'}</em></header><div class="document-grid">${documents.map(([action,title,description,count],index)=>`<article><i>${String(index+1).padStart(2,'0')}</i><span><b>${title}</b><small>${description}</small><em>${count}</em></span><button class="secondary-button small" data-action="download-${action}" ${canDownload?'':'disabled'}>下载打印版</button></article>`).join('')}</div></section>`;
}
function renderStep6() {
  const generated=Boolean(state.orderbookGeneratedAt), stale=orderbookIsStale(), staleSchedule=scheduleIsStale(), version=Number(state.versions.orderbookVersion||0);
  return stepShell('生成本届运动会秩序册','系统已把赛事信息、报名名单和编排结果合并为一份可打印文档。',`
    <div class="orderbook-config"><div><span>参考去年秩序册结构</span><b>数据表自动生成，文字资料按需补充</b><small>代表队统计、项目统计、名单、日程和分组无需再手工排版。</small></div><button class="secondary-button" data-action="edit-orderbook">编辑封面与资料页</button></div>
    <div class="orderbook-layout"><div class="book-cover"><div class="book-mark"><i></i><span>SPORTS MEET</span></div><p>${esc(state.event.school)}</p><h2>${esc(state.orderbook.slogan)}</h2><span>—— ${esc(state.event.name)}</span><small>${formatDate(state.event.dateStart)} · ${esc(state.event.venue)}</small></div><div class="orderbook-parts"><h3>将自动生成的秩序册目录</h3>${orderbookSections()}</div></div>
    ${staleSchedule?`<div class="stale-banner"><i>!</i><span><b>当前编排已经过期</b><small>${esc(state.versions.lastChangeReason)}；报名或项目变化影响了号码和组次，请先重新编排。</small></span><button class="primary-button small" data-action="go-schedule">返回重新编排</button></div>`:stale?`<div class="stale-banner"><i>!</i><span><b>第 ${version} 版秩序册已经过期</b><small>${esc(state.versions.lastChangeReason)}；请生成新版本后再下载或打印。</small></span><button class="primary-button small" data-action="generate-orderbook">生成第 ${version+1} 版</button></div>`:generated?`<div class="success-banner"><i>✓</i><span><b>第 ${version} 版秩序册已生成</b><small>生成时间：${esc(state.orderbookGeneratedAt || '刚刚')}。当前报名与编排版本一致。</small></span></div>`:''}
    ${preMeetDocumentCenter(generated&&!stale&&!staleSchedule)}
    ${state.orderbook.history.length?`<details class="advanced-box version-history"><summary>查看秩序册版本记录（${state.orderbook.history.length}）</summary>${[...state.orderbook.history].reverse().map(item=>`<p><b>第 ${item.version} 版</b><span>${esc(item.generatedAt)}</span><small>报名数据 R${item.sourceRevision} · 编排 R${item.scheduleRevision}</small></p>`).join('')}</details>`:''}`, `<button class="secondary-button" data-action="previous-step">← 返回编排</button>${generated&&!stale&&!staleSchedule?`<div class="footer-actions"><button class="secondary-button" data-action="download-orderbook">${publicDemoMode?'Word 导出仅私有部署可用':'下载可编辑版'}</button><button class="primary-button" data-action="print-orderbook">打印 / 另存为 PDF</button></div>`:(stale||staleSchedule)?'<span></span>':'<button class="primary-button glow" data-action="generate-orderbook">生成秩序册 →</button>'}`);
}
function renderWizard() {
  setCrumb('办赛向导');
  const contents=[renderStep1,renderStep2,renderStep3,renderStep4,renderStep5,renderStep6];
  app.innerHTML=`${pageHeading('一件事，一步步完成','办好一届校运会','当前只聚焦报名结束前的准备、自动编排和秩序册。完成当前一步，再进入下一步。')} ${wizardStepper()} ${contents[state.wizardStep-1]()}`;
}

function registrationRoster(classInfo, admin=false) {
  const stats=classStats(classInfo), editable=registrationEditable();
  return `<section class="roster-head"><div><button class="text-button" data-action="back-classes">← 返回班级列表</button><h2>${esc(classInfo.name)}</h2><p>班主任：${esc(classInfo.teacher)} · ${stats.registered} 名学生已报名 · ${stats.entries} 个报项</p></div><em class="status ${classInfo.submitted?'ok':'pending'}">${classInfo.submitted?'已提交':'草稿'}</em></section>
  <div class="rule-bar"><span>每人默认限报 <b>${state.rules.maxItems}</b> 项</span><span>单项每班默认 <b>${state.rules.classLimit}</b> 人</span><span>${editable?'报名开放中，修改自动保存':'报名已关闭，仅可查看'}</span></div>
  <section class="roster-card"><div class="roster-toolbar"><div><b>学生与报项</b><small>不必预先导入名单，可以直接输入姓名</small></div>${editable?`<button class="primary-button small" data-action="add-student">+ 输入学生姓名</button>`:''}</div>
  <div class="table-wrap"><table class="clean-table roster-table"><thead><tr><th>学生</th><th>性别</th><th>已报项目</th><th>状态</th><th></th></tr></thead><tbody>${classInfo.students.map(student=>{const selected=student.items.map(getProject).filter(Boolean);return `<tr><td><b>${esc(student.name)}</b><small>${esc(student.id)}</small></td><td>${esc(student.gender)}</td><td><div class="chips">${selected.length?selected.map(project=>`<span>${esc(project.name)}${editable?`<button data-remove-entry="${classInfo.id}|${student.id}|${project.id}">×</button>`:''}</span>`).join(''):'<em>尚未报名</em>'}</div></td><td><span class="status ${selected.length?'ok':'pending'}">${selected.length?`已报 ${selected.length} 项`:'待选择'}</span></td><td>${editable?`<button class="row-button" data-pick-student="${classInfo.id}|${student.id}">${selected.length?'调整项目':'+ 选择项目'}</button>`:'—'}</td></tr>`;}).join('')||'<tr><td colspan="5"><div class="empty-inline">还没有学生，点击“输入学生姓名”开始报名。</div></td></tr>'}</tbody></table></div></section>
  <footer class="roster-footer"><p>系统会自动检查个人限报和班级单项人数。</p>${editable?`<button class="primary-button" data-submit-class="${classInfo.id}">${admin?'管理员确认此班报名':'提交本班报名'}</button>`:''}</footer>`;
}
function allEntryRows() {
  return state.classes.flatMap(classInfo=>classInfo.students.flatMap(student=>student.items.map(id=>({classInfo,student,project:getProject(id)})))).filter(item=>item.project).map(item=>`<tr><td><b>${esc(item.student.name)}</b><small>${esc(item.student.id)}</small></td><td>${esc(item.classInfo.name)}</td><td>${esc(item.student.gender)}</td><td>${esc(projectLabel(item.project))}</td><td><span class="status ${item.classInfo.submitted?'ok':'pending'}">${item.classInfo.submitted?'已提交':'草稿'}</span></td></tr>`).join('');
}
function renderRegistrations() {
  setCrumb('报名管理');
  let body;
  if(state.registrationMode==='roster') body=registrationRoster(getClass(),true);
  else if(state.registrationMode==='all') body=`<section class="roster-card"><div class="roster-toolbar"><div><b>全部报名明细</b><small>${totals().entries} 条报项</small></div><input id="registrationSearch" class="search-input" placeholder="搜索学生、班级或项目" /></div><div class="table-wrap"><table class="clean-table"><thead><tr><th>学生</th><th>班级</th><th>性别</th><th>项目</th><th>状态</th></tr></thead><tbody id="registrationBody">${allEntryRows()||'<tr><td colspan="5"><div class="empty-inline">暂无报名记录</div></td></tr>'}</tbody></table></div></section>`;
  else body=classCards();
  app.innerHTML=`${pageHeading('管理员工作台','报名管理','查看所有班级报名情况，进入任一班级即可代报名或纠错。',`<button class="secondary-button" data-action="export-registrations">导出报名汇总</button>`)}
  <div class="registration-state ${registrationEditable()?'is-open':'is-closed'}"><span><i></i>${registrationEditable()?'班主任报名入口开放中':'当前报名入口未开放或已关闭'}</span><p>${statusMeta()[0]}</p><button class="text-button" data-action="go-wizard-registration">返回办赛步骤 →</button></div>${registrationMetrics()}
  <div class="tab-bar"><button class="${state.registrationMode==='classes'?'active':''}" data-registration-mode="classes">按班级查看</button><button class="${state.registrationMode==='all'?'active':''}" data-registration-mode="all">全部报名明细</button>${state.registrationMode==='roster'?'<button class="active">班级代报名</button>':''}</div>${body}`;
}
function teacherClosedMessage() {
  const notOpen=state.status==='draft';
  return `<section class="teacher-closed"><i>${notOpen?'○':'✓'}</i><h2>${notOpen?'管理员尚未开放报名':'本届运动会报名已结束'}</h2><p>${notOpen?'项目和规则设置完成后，管理员会开放班主任入口。':'你仍可查看和打印本班报名确认单；如需修改，请联系体育组重新开放报名。'}</p>${notOpen?'':'<button class="primary-button" data-view="teacher-summary">查看本班报名确认单</button>'}</section>`;
}
function renderTeacher() {
  state.activeClassId='g1c3'; const classInfo=getClass(); setCrumb('本班报名');
  app.innerHTML=`${pageHeading('班主任端',`${esc(classInfo.name)}运动会报名`,'直接输入参赛学生姓名，再为每名学生勾选项目。项目与限额由体育组统一设置。',registrationEditable()?'<button class="secondary-button" data-view="teacher-summary">查看报名确认单</button>':'')}
  ${registrationEditable()?`<section class="teacher-notice"><div><span>报名开放中</span><h3>请在 ${formatDate(state.event.registrationEnd)} 前提交</h3><p>草稿实时保存；截止前可以继续调整。</p></div><b>${activeProjects().filter(item=>item.group.includes(classInfo.grade)||item.group.includes('全校')).length}<small>个组别项目</small></b></section>${registrationRoster(classInfo,false)}`:teacherClosedMessage()}`;
}
function renderTeacherSummary() {
  const classInfo=getClass('g1c3'), stats=classStats(classInfo);
  const groups=state.projects.map(project=>({project,students:classInfo.students.filter(student=>student.items.includes(project.id))})).filter(group=>group.students.length);
  setCrumb('报名确认单');
  app.innerHTML=`${pageHeading('核对后再提交','本班报名确认单',`共 ${stats.registered} 名学生、${stats.entries} 个报项。`,'<button class="secondary-button" data-view="teacher">← 返回报名</button><button class="primary-button" data-action="print-summary">打印确认单</button>')}
  <section class="summary-sheet"><header><p>${esc(state.event.school)}</p><h2>${esc(state.event.name)}报名表</h2><span>${esc(classInfo.name)} · 班主任：${esc(classInfo.teacher)}</span></header><div class="summary-groups">${groups.map(group=>`<article><h3>${esc(group.project.group)} · ${esc(group.project.name)}</h3>${group.students.map(student=>`<p><b>${esc(student.name)}</b><span>${esc(student.gender)} · ${esc(student.id)}</span></p>`).join('')}</article>`).join('')||'<div class="empty-inline">本班暂时没有报名记录</div>'}</div><footer>打印日期：${formatDate(new Date().toISOString())}</footer></section>`;
}
function renderOrderbook() {
  setCrumb('秩序册');
  if(state.maxUnlocked<6 || !state.schedule.length || scheduleIsStale() || detectScheduleConflicts().length) {
    app.innerHTML=`${pageHeading('赛前最后成果','赛事秩序册','报名数据、号码布和编排结果都将在这里汇总。')}<section class="teacher-closed"><i>6</i><h2>请先完成报名和自动编排</h2><p>秩序册依赖最终报名名单、号码布和分组道次；编排过期或仍有冲突时不会生成。</p><button class="primary-button" data-action="resume-wizard">继续当前办赛步骤 →</button></section>`;
    return;
  }
  state.wizardStep=6;
  app.innerHTML=`${pageHeading('赛前最后成果','赛事秩序册','报名数据、号码布和编排结果都将在这里汇总。','<button class="secondary-button" data-view="wizard">返回办赛向导</button>')} ${renderStep6()}`;
}

function updateChrome() {
  const teacher=state.role==='teacher', meta=statusMeta();
  $$('.admin-only').forEach(el=>el.classList.toggle('hidden',teacher));
  $$('.teacher-only').forEach(el=>el.classList.toggle('hidden',!teacher));
  $('#userAvatar').textContent=teacher?'李':'陈'; $('#userName').textContent=teacher?'李敏老师':'陈老师';
  $('#userRole').textContent=teacher?'高一（3）班班主任 · 点击切换端口':'赛事管理员 · 点击切换端口';
  $('#rolePillText').textContent=teacher?'班主任端':'管理员端';
  $('#publicDemoNotice')?.toggleAttribute('hidden',!publicDemoMode);
  $('#sideEventName').textContent=state.event.name; $('#sideEventMeta').textContent=`${state.event.school} · ${meta[0]}`;
  const pending=state.classes.filter(item=>!item.submitted).length; $('#registrationBadge').textContent=pending; $('#registrationBadge').hidden=!pending;
  $$('.nav-link').forEach(link=>link.classList.toggle('active',link.dataset.view===state.view));
}
function render() {
  updateChrome();
  const routes={wizard:renderWizard,registrations:renderRegistrations,orderbook:renderOrderbook,teacher:renderTeacher,'teacher-summary':renderTeacherSummary};
  (routes[state.view] || renderWizard)(); updateChrome(); window.scrollTo?.(0,0);
}
function goStep(step) {
  if(step>state.maxUnlocked) { toast('请先完成当前步骤'); return; }
  state.view='wizard'; state.wizardStep=Math.max(1,Math.min(6,step)); saveWorkspace(); render();
}
function unlockNext() {
  state.maxUnlocked=Math.max(state.maxUnlocked,state.wizardStep+1); state.wizardStep=Math.min(6,state.wizardStep+1); saveWorkspace(); render();
}
function toggleRegistration(classId,studentId,projectId) {
  if(!registrationEditable()) return '报名已经关闭，不能再修改';
  const classInfo=getClass(classId), student=classInfo?.students.find(item=>item.id===studentId), project=getProject(projectId);
  if(!classInfo||!student||!project) return '报名数据不存在';
  if(student.items.includes(projectId)) { student.items=student.items.filter(id=>id!==projectId); classInfo.submitted=false; touchSource(`${classInfo.name}取消${student.name}的${project.name}报名`); saveWorkspace(); return `已取消 ${student.name} 的${project.name}报名`; }
  const group=getCompetitionGroup(classInfo.grade,student.gender), maxItems=Number(group?.maxItems||state.rules.maxItems), classLimit=Number(project.maxPerClass||group?.classLimit||state.rules.classLimit);
  if(!group?.enabled||!projectMatchesGroup(project,group)||!project.enabled) return `${project.name}不在${classInfo.grade}${student.gender}生的可报范围内`;
  if(student.items.length>=maxItems) return `${student.name} 已达到每人限报 ${maxItems} 项`;
  if(classProjectCount(classInfo,projectId)>=classLimit) return `${classInfo.name}${project.name}已达到每班 ${classLimit} 人`;
  student.items.push(projectId); classInfo.submitted=false; touchSource(`${classInfo.name}新增${student.name}的${project.name}报名`); saveWorkspace(); return `已为 ${student.name} 报名${project.name}`;
}

function openModal(type,payload={}) {
  let content='';
  if(type==='role') content=`<h2 id="modalTitle">切换操作端口</h2><p>用同一份演示数据体验体育老师和班主任的完整协作。</p><div class="role-options"><button data-switch-role="admin" class="${state.role==='admin'?'selected':''}"><i>A</i><span><b>赛事管理员端</b><small>建赛、设置项目、查看全校报名、编排并生成秩序册</small></span><em>进入 →</em></button><button data-switch-role="teacher" class="${state.role==='teacher'?'selected':''}"><i>T</i><span><b>班主任端</b><small>输入学生姓名、选择项目、核对并提交本班报名</small></span><em>进入 →</em></button></div>`;
  if(type==='help') content=`<h2 id="modalTitle">这版怎么体验？</h2><p>管理员沿着六步向导完成一届运动会，复杂参数只在需要时展开。</p><ol class="help-steps"><li><b>先设置</b><span>赛事时段、年级班级、竞赛组和项目矩阵。</span></li><li><b>再报名</b><span>班主任直接输入姓名选项目，管理员查看进度并代报名。</span></li><li><b>最后收口</b><span>关闭报名、拖动编排、处理冲突并生成有版本号的秩序册。</span></li></ol><div class="modal-actions"><button class="secondary-button" data-action="reset-demo">重置演示数据</button><button class="secondary-button" data-action="demo-schedule">直接体验拖动编排</button><button class="primary-button" data-action="close-modal">明白了</button></div>`;
  if(type==='class') { const item=payload.index===undefined?null:state.classes[payload.index], grades=[...new Set([...state.classes.map(entry=>entry.grade),'四年级','五年级','六年级','七年级','八年级','九年级','高一','高二','高三'])]; content=`<h2 id="modalTitle">${item?'编辑班级':'添加参赛班级'}</h2><p>只需填写班级和班主任。学生名单可以由班主任报名时直接输入。</p><form id="classForm" data-index="${payload.index??''}" class="modal-form"><label>年级<select name="grade">${grades.map(grade=>`<option ${item?.grade===grade?'selected':''}>${grade}</option>`).join('')}</select></label><label>班级名称<input name="name" required value="${esc(item?.name||'')}" placeholder="例如：高一（2）班" /></label><label>班主任姓名<input name="teacher" required value="${esc(item?.teacher||'')}" placeholder="例如：周老师" /></label><div class="modal-actions"><button type="button" class="secondary-button" data-action="close-modal">取消</button><button class="primary-button">保存班级</button></div></form>`; }
  if(type==='gradeBatch') content=`<h2 id="modalTitle">批量生成一个年级的班级</h2><p>这是参考系统中最省时间的做法：输入班级数量后自动创建，名称仍可逐个修改。</p><form id="gradeBatchForm" class="modal-form"><label>年级名称<select name="grade"><option>四年级</option><option>五年级</option><option>六年级</option><option>七年级</option><option>八年级</option><option>九年级</option><option selected>高一</option><option>高二</option><option>高三</option></select></label><div class="form-grid"><label>班级数量<input name="count" type="number" min="1" max="30" value="6" required /></label><label>从几班开始<input name="start" type="number" min="1" max="50" value="1" required /></label></div><label>班级名称格式<select name="format"><option value="parentheses">高一（1）班</option><option value="numeric">701班 / 801班</option></select></label><div class="modal-actions"><button type="button" class="secondary-button" data-action="close-modal">取消</button><button class="primary-button">生成班级</button></div></form>`;
  if(type==='project') { const item=payload.index===undefined?null:state.projects[payload.index], groupNames=activeGroups().map(groupLabel), categories=['短跑','中长跑','跨栏','跳跃','投掷','接力/团体','趣味项目','全能项目','其他']; content=`<h2 id="modalTitle">${item?'设置比赛项目':'添加自定义项目'}</h2><p>项目性质会决定报名提示、编排时长以及检录表和记录表的字段。</p><form id="projectForm" data-index="${payload.index??''}" class="modal-form"><label>项目名称<input name="name" required value="${esc(item?.name||'')}" placeholder="例如：30 米迎面接力" /></label><div class="form-grid"><label>项目分类<select name="category">${categories.map(category=>`<option ${item?.category===category?'selected':''}>${category}</option>`).join('')}</select></label><label>比赛类型<select name="type">${['径赛','田赛','团体赛','趣味项目','全能项目'].map(value=>`<option ${item?.type===value?'selected':''}>${value}</option>`).join('')}</select></label><label>项目性质<select name="nature"><option ${item?.nature!=='团体'?'selected':''}>个人</option><option ${item?.nature==='团体'?'selected':''}>团体</option></select></label><label>成绩类型<select name="resultType">${['时间','远度','高度','次数','积分','胜负'].map(value=>`<option ${item?.resultType===value?'selected':''}>${value}</option>`).join('')}</select></label><label>参赛组别<select name="group">${groupNames.map(group=>`<option ${item?.group===group?'selected':''}>${group}</option>`).join('')}</select></label><label>场地<input name="venue" required value="${esc(item?.venue||state.event.venue)}" /></label><label>赛次<select name="rounds">${['决赛','预赛 / 决赛','循环赛','淘汰赛'].map(value=>`<option ${item?.rounds===value?'selected':''}>${value}</option>`).join('')}</select></label><label>每班限报人数<input name="maxPerClass" type="number" min="1" max="60" value="${item?.maxPerClass||state.rules.classLimit}" /></label><label>每队人数<input name="teamSize" type="number" min="1" max="60" value="${item?.teamSize||1}" /></label><label>预计占用时间<input name="duration" type="number" min="5" max="180" step="5" value="${item?.duration||20}" /></label></div><div class="modal-actions"><button type="button" class="secondary-button" data-action="close-modal">取消</button><button class="primary-button">保存并同步</button></div></form>`; }
  if(type==='student') { const classInfo=getClass(payload.classId); content=`<h2 id="modalTitle">输入参赛学生姓名</h2><p>学生会立即加入 ${esc(classInfo.name)}，然后即可选择报名项目。</p><form id="studentForm" data-class-id="${classInfo.id}" class="modal-form"><label>学生姓名<input name="name" required autofocus placeholder="直接输入姓名" /></label><div class="form-grid"><label>性别<select name="gender"><option>男</option><option>女</option></select></label><label>学号（可不填）<input name="studentId" placeholder="系统可自动生成" /></label></div><div class="modal-actions"><button type="button" class="secondary-button" data-action="close-modal">取消</button><button class="primary-button">添加并选择项目</button></div></form>`; }
  if(type==='projectPicker') { const classInfo=getClass(payload.classId), student=classInfo.students.find(item=>item.id===payload.studentId), projects=eligibleProjects(classInfo,student), group=getCompetitionGroup(classInfo.grade,student.gender), maxItems=group?.maxItems||state.rules.maxItems; content=`<h2 id="modalTitle">为 ${esc(student.name)} 选择项目</h2><p>${esc(classInfo.name)} · ${student.gender}生 · 最多 ${maxItems} 项，当前已选 ${student.items.length} 项。</p><div class="project-picker">${projects.map(project=>{const selected=student.items.includes(project.id),count=classProjectCount(classInfo,project.id),limit=project.maxPerClass||group?.classLimit||state.rules.classLimit;return `<button class="${selected?'selected':''}" data-toggle-entry="${classInfo.id}|${student.id}|${project.id}"><span><i>${esc(project.type)}</i><b>${esc(project.name)}</b><small>${esc(project.nature||'个人')} · ${esc(project.resultType||'成绩')} · ${esc(project.venue)}${project.nature==='团体'?` · 每队 ${project.teamSize||project.maxPerClass} 人`:''}</small></span><em>${selected?'✓ 已选择':`${count}/${limit} 人`}</em></button>`;}).join('')||'<div class="empty-inline">没有符合年级和性别的可报项目，请联系管理员检查竞赛组项目矩阵。</div>'}</div><div class="modal-actions"><button class="primary-button" data-action="finish-picking">完成选择</button></div>`; }
  if(type==='orderbookSettings') content=`<h2 id="modalTitle">编辑封面与资料页</h2><p>报名统计、日程和分组由系统自动生成；这里只补充去年秩序册中的文字资料。</p><form id="orderbookForm" class="modal-form"><label>封面主题语<input name="slogan" required value="${esc(state.orderbook.slogan)}" /></label><label class="check-label"><input name="includeOfficials" type="checkbox" ${state.orderbook.includeOfficials?'checked':''} /><span>加入工作人员名单</span></label><label>工作人员与裁判分工<textarea name="officials" rows="6" placeholder="例如：总裁判长、径赛裁判长、检录员、计时员……">${esc(state.orderbook.officials)}</textarea></label><label class="check-label"><input name="includeCeremony" type="checkbox" ${state.orderbook.includeCeremony?'checked':''} /><span>加入开闭幕式方案</span></label><label>开闭幕式流程<textarea name="ceremony" rows="6" placeholder="可直接粘贴学校确定的议程与分工">${esc(state.orderbook.ceremony)}</textarea></label><div class="modal-actions"><button type="button" class="secondary-button" data-action="close-modal">取消</button><button class="primary-button">保存资料</button></div></form>`;
  if(type==='conflicts') { const conflicts=detectScheduleConflicts(); content=`<h2 id="modalTitle">编排冲突检查</h2><p>每次拖动或输入时间后都会重新计算。冲突必须处理后才能确认编排和生成赛前表册。</p><div class="conflict-modal-list">${conflicts.map((item,index)=>`<article data-conflict-type="${item.type}"><i>${index+1}</i><span><b>${esc(item.title)} · ${esc(item.events.join(' ↔ '))}</b><small>${formatDate(item.date)} ${esc(item.time)}<br>${esc(item.reason)}</small><em>处理建议：${esc(item.suggestion)}</em></span></article>`).join('')||'<div class="empty-inline">当前没有发现冲突。</div>'}</div><div class="modal-actions"><button class="primary-button" data-action="close-modal">返回调整</button></div>`; }
  if(type==='closeRegistration') { const pending=state.classes.filter(item=>!item.submitted); content=`<div class="confirm-icon">!</div><h2 id="modalTitle">确认报名已经结束？</h2><p>关闭后，班主任将不能再添加学生或调整项目。管理员仍可重新开放，但已有编排和秩序册会标记为过期。</p><div class="check-summary"><span>已提交 ${totals().submitted} / ${state.classes.length} 个班级</span><span>${totals().registered} 名运动员 · ${totals().entries} 个报项</span>${pending.length?`<span class="warning-text">仍有 ${pending.length} 个班级未提交：${esc(pending.map(item=>item.name).join('、'))}</span>`:'<span>所有班级均已提交</span>'}</div><div class="modal-actions"><button class="secondary-button" data-action="close-modal">再检查一下</button><button class="danger-button" data-action="close-registration">确认关闭报名</button></div>`; }
  $('#modalContent').innerHTML=content; $('#modal').classList.remove('hidden'); $('#modalBackdrop').classList.remove('hidden');
}
function closeModal() { $('#modal').classList.add('hidden'); $('#modalBackdrop').classList.add('hidden'); }
function csvDownload(filename,rows) {
  const csv='\ufeff'+rows.map(row=>row.map(cell=>`"${String(cell??'').replace(/"/g,'""')}"`).join(',')).join('\n');
  const link=document.createElement('a'); link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})); link.download=filename; link.click(); URL.revokeObjectURL(link.href); toast(`${filename} 已下载`);
}
function saveCurrentStep() {
  if(state.wizardStep===1) {
    const form=$('#eventForm'); if(!form.reportValidity()) return false;
    const next=Object.fromEntries(new FormData(form).entries());
    if(next.dateStart>next.dateEnd) { toast('结束日期不能早于开始日期'); return false; }
    if(timeToMinutes(next.morningStart)>=timeToMinutes(next.morningEnd)||timeToMinutes(next.afternoonStart)>=timeToMinutes(next.afternoonEnd)||timeToMinutes(next.morningEnd)>=timeToMinutes(next.afternoonStart)) { toast('请检查上午、下午比赛时段的先后顺序'); return false; }
    if(JSON.stringify(state.event)!==JSON.stringify({...state.event,...next})) touchSource('赛事时间或基本信息发生变化');
    Object.assign(state.event,next); state.scheduleDateFilter=state.event.dateStart;
  }
  if(state.wizardStep===2) {
    if(!state.classes.length) { toast('请至少添加一个参赛班级'); return false; }
    if(!activeGroups().length) { toast('请至少启用一个参赛竞赛组'); return false; }
    const start=Math.max(1,Number($('#bibStart')?.value||1)), digits=Number($('#bibDigits')?.value||3);
    if(start!==Number(state.rules.bibStart)||digits!==Number(state.rules.bibDigits)) { state.rules.bibStart=start; state.rules.bibDigits=digits; touchSource('号码布规则发生变化'); }
  }
  if(state.wizardStep===3) {
    if(!state.projects.some(item=>item.enabled)) { toast('请至少启用一个比赛项目'); return false; }
    const uncovered=activeGroups().filter(group=>!state.projects.some(project=>project.enabled&&projectMatchesGroup(project,group)));
    if(uncovered.length) { toast(`${uncovered.map(groupLabel).join('、')}还没有可报项目`); return false; }
    const form=$('#rulesForm'); if(!form.reportValidity()) return false; const data=new FormData(form);
    const next={maxItems:Number(data.get('maxItems')),classLimit:Number(data.get('classLimit')),lanes:Number(data.get('lanes')),interval:Number(data.get('interval'))};
    if(Object.entries(next).some(([key,value])=>Number(state.rules[key])!==value)) touchSource('报名或编排规则发生变化');
    Object.assign(state.rules,next);
  }
  saveWorkspace(); return true;
}
function generateSchedule() {
  const venueCursors={}, schedule=[], dates=eventDates(), morningStart=timeToMinutes(state.event.morningStart), morningEnd=timeToMinutes(state.event.morningEnd), afternoonStart=timeToMinutes(state.event.afternoonStart), afternoonEnd=timeToMinutes(state.event.afternoonEnd); assignBibs();
  const normalizeCursor=cursor=>{
    if(cursor.minutes>morningEnd&&cursor.minutes<afternoonStart) cursor.minutes=afternoonStart;
    if(cursor.minutes>afternoonEnd) { cursor.dateIndex++; cursor.minutes=morningStart; }
    if(cursor.dateIndex>=dates.length) { cursor.dateIndex=dates.length-1; cursor.minutes=Math.max(cursor.minutes,afternoonEnd+5); cursor.overflow=true; }
    return cursor;
  };
  activeProjects().forEach(project=>{
    const byClass=sortedClasses().map(classInfo=>classInfo.students.filter(student=>student.items.includes(project.id)).map(student=>({name:student.name,className:classInfo.name,bib:student.bib||'—'}))).filter(list=>list.length);
    const athletes=[];
    if(project.nature==='团体') byClass.forEach(list=>athletes.push({name:`${list[0].className}代表队`,className:list[0].className,bib:list.map(item=>item.bib).join('、'),members:list,team:true}));
    else for(let index=0;byClass.some(list=>list[index]);index++) byClass.forEach(list=>{if(list[index]) athletes.push(list[index]);});
    if(!athletes.length) return;
    const cursor=venueCursors[project.venue]||{dateIndex:0,minutes:morningStart};
    const size=project.type==='径赛'?state.rules.lanes:athletes.length;
    for(let offset=0;offset<athletes.length;offset+=size) {
      const group=athletes.slice(offset,offset+size), heatIndex=Math.floor(offset/size)+1, totalHeats=Math.ceil(athletes.length/size);
      const groupKeys=new Set(group.flatMap(athlete=>athlete.members?.length?athlete.members:[athlete]).map(athlete=>`${athlete.className}|${athlete.name}`));
      normalizeCursor(cursor);
      while(schedule.some(item=>{
        if(scheduleDate(item)!==dates[cursor.dateIndex]||!scheduleParticipants(item).some(athlete=>groupKeys.has(`${athlete.className}|${athlete.name}`))) return false;
        const newStart=cursor.minutes,newEnd=newStart+Number(project.duration||20),oldStart=timeToMinutes(scheduleTime(item)),oldEnd=scheduleEnd(item);
        const gap=oldEnd<=newStart?newStart-oldEnd:newEnd<=oldStart?oldStart-newEnd:0;
        return gap<state.rules.interval;
      })) { cursor.minutes+=5; normalizeCursor(cursor); }
      schedule.push({id:`schedule-${project.id}-${heatIndex}`,projectId:project.id,projectName:project.name,type:project.type,nature:project.nature||'个人',resultType:project.resultType||'成绩',duration:Number(project.duration||20),group:project.group,venue:project.venue,date:dates[cursor.dateIndex],time:minutesToTime(cursor.minutes),heatName:totalHeats>1?`第 ${heatIndex} 组`:'决赛',athletes:group,overflow:Boolean(cursor.overflow)});
      const duration=Number(project.duration||20);
      cursor.minutes += duration; normalizeCursor(cursor);
    }
    venueCursors[project.venue]=cursor;
  });
  state.schedule=schedule; state.scheduleHistory=[]; state.scheduleView='timeline'; state.scheduleDateFilter=dates[0]; state.status='closed';
  state.versions.scheduleSourceRevision=sourceRevision(); touchSchedule('重新自动生成编排'); saveWorkspace();
}
function rememberSchedule() {
  state.scheduleHistory=state.scheduleHistory||[];
  state.scheduleHistory.push(JSON.parse(JSON.stringify(state.schedule)));
  if(state.scheduleHistory.length>20) state.scheduleHistory.shift();
}
function moveScheduleItem(id,date,time,venue) {
  const item=state.schedule.find(entry=>entry.id===id); if(!item) return;
  rememberSchedule();
  const original={date:scheduleDate(item),time:scheduleTime(item),venue:item.venue};
  const occupied=state.schedule.find(entry=>entry.id!==id&&scheduleDate(entry)===date&&scheduleTime(entry)===time&&entry.venue===venue);
  if(occupied) { occupied.date=original.date; occupied.time=original.time; occupied.venue=original.venue; }
  if(occupied) occupied.sourceConfirmed=false;
  item.date=date; item.time=time; item.venue=venue; item.sourceConfirmed=false; state.status='closed'; touchSchedule(`调整${item.projectName}的比赛时间或场地`); saveWorkspace();
}
function undoSchedule() {
  const previous=state.scheduleHistory?.pop(); if(!previous) return false;
  state.schedule=previous; state.status='closed'; touchSchedule('撤销一次编排调整'); saveWorkspace(); return true;
}
function orderbookHtml() {
  assignBibs(); const total=totals(), classes=sortedClasses(), projects=activeProjects();
  const registered=classInfo=>classInfo.students.filter(student=>student.items.length);
  const teamStats=classes.map(classInfo=>{const students=registered(classInfo),male=students.filter(item=>item.gender==='男').length,female=students.filter(item=>item.gender==='女').length;return `<tr><td>${esc(classInfo.name)}</td><td>${male}</td><td>${female}</td><td>${students.length}</td><td>${esc(classInfo.teacher)}</td></tr>`;}).join('');
  const eventNames=[...new Set(projects.map(item=>item.name))];
  const groups=[...new Set(projects.map(item=>item.group))];
  const eventStats=groups.map(group=>`<tr><td>${esc(group)}</td>${eventNames.map(name=>{const ids=projects.filter(item=>item.group===group&&item.name===name).map(item=>item.id);const count=classes.reduce((sum,classInfo)=>sum+classInfo.students.reduce((n,student)=>n+student.items.filter(id=>ids.includes(id)).length,0),0);return `<td>${count||''}</td>`;}).join('')}<td>${projects.filter(item=>item.group===group).reduce((sum,project)=>sum+classes.reduce((n,classInfo)=>n+classInfo.students.filter(student=>student.items.includes(project.id)).length,0),0)}</td></tr>`).join('');
  const rosters=classes.map(classInfo=>`<section class="keep"><h3>${esc(classInfo.name)}　领队：${esc(classInfo.teacher)}</h3>${['男','女'].map(gender=>{const students=registered(classInfo).filter(item=>item.gender===gender);return students.length?`<h4>${gender}子组</h4><div class="roster-lines">${students.map(student=>`<span><b>${esc(student.bib)}</b> ${esc(student.name)}（${student.items.map(id=>esc(getProject(id)?.name||'')).join('、')}）</span>`).join('')}</div>`:'';}).join('')}</section>`).join('');
  const sortedSchedule=[...state.schedule].sort((a,b)=>scheduleDate(a).localeCompare(scheduleDate(b))||scheduleTime(a).localeCompare(scheduleTime(b))||a.venue.localeCompare(b.venue,'zh-CN'));
  const scheduleTables=['径赛','田赛'].map(type=>`<h3>${type}</h3><table><thead><tr><th>序号</th><th>日期</th><th>时间</th><th>组别</th><th>项目</th><th>赛段</th><th>人数</th><th>场地</th></tr></thead><tbody>${sortedSchedule.filter(item=>item.type===type).map((item,index)=>`<tr><td>${index+1}</td><td>${formatDate(scheduleDate(item))}</td><td>${scheduleTime(item)}</td><td>${esc(item.group)}</td><td>${esc(item.projectName)}</td><td>${esc(item.heatName)}</td><td>${item.athletes.length}</td><td>${esc(item.venue)}</td></tr>`).join('')||'<tr><td colspan="8">无</td></tr>'}</tbody></table>`).join('');
  const groupTables=sortedSchedule.map((item,index)=>`<section class="event-group keep"><h3>${index+1}. [${formatDate(scheduleDate(item))} ${scheduleTime(item)}] ${esc(item.group)}　${esc(item.projectName)}　${esc(item.heatName)}　${item.athletes.length} 人</h3><table><thead><tr><th>${item.type==='径赛'?'道次':'序号'}</th>${item.athletes.map((athlete,lane)=>`<th>${lane+1}</th>`).join('')}</tr></thead><tbody><tr><th>号码</th>${item.athletes.map(athlete=>`<td>${esc(athlete.bib)}</td>`).join('')}</tr><tr><th>姓名</th>${item.athletes.map(athlete=>`<td>${esc(athlete.name)}</td>`).join('')}</tr><tr><th>班级</th>${item.athletes.map(athlete=>`<td>${esc(athlete.className)}</td>`).join('')}</tr></tbody></table></section>`).join('');
  const chineseNumber=['','一','二','三','四','五','六','七','八','九','十']; let sectionNumber=3;
  const officialsNumber=state.orderbook.includeOfficials&&state.orderbook.officials?sectionNumber++:null;
  const ceremonyNumber=state.orderbook.includeCeremony&&state.orderbook.ceremony?sectionNumber++:null;
  const teamNumber=sectionNumber++, eventNumber=sectionNumber++, rosterNumber=sectionNumber++, scheduleNumber=sectionNumber++, groupNumber=sectionNumber++;
  const optionalOfficials=officialsNumber?`<section class="page"><h2>${chineseNumber[officialsNumber]}、工作人员名单</h2><p class="preline">${esc(state.orderbook.officials)}</p></section>`:'';
  const optionalCeremony=ceremonyNumber?`<section class="page"><h2>${chineseNumber[ceremonyNumber]}、开闭幕式方案</h2><p class="preline">${esc(state.orderbook.ceremony)}</p></section>`:'';
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(state.event.name)}秩序册</title><style>@page{size:A4;margin:16mm 15mm 17mm}*{box-sizing:border-box}body{font-family:"SimSun","Microsoft YaHei",sans-serif;color:#171a20;margin:0;font-size:10.5pt;line-height:1.55}.page{break-before:page}.cover{min-height:255mm;display:flex;flex-direction:column;align-items:center;text-align:center;padding:30mm 12mm;background:linear-gradient(155deg,#e8f8ff,#247ac2);border:1px solid #c9dbea}.cover .kicker{letter-spacing:.25em;margin-top:30mm}.cover h1{font-size:29pt;line-height:1.45;margin:12mm 0 4mm}.cover h2{font-size:17pt;border:0;margin:0}.cover .date{margin-top:auto;font-size:14pt}.cover .school{font-size:13pt;font-weight:bold;margin-top:5mm}.toc h2,.section-title{text-align:center;font-size:20pt;letter-spacing:.2em;border:0;margin:10mm 0}.toc ol{list-style:none;padding:0 12mm}.toc li{display:flex;gap:8px;border-bottom:1px dotted #777;padding:4mm 0}.toc li span:last-child{margin-left:auto}h2{font-size:17pt;border-bottom:2px solid #222;padding-bottom:3mm;margin:6mm 0}h3{font-size:12pt;margin:5mm 0 2mm}h4{font-size:10.5pt;margin:2mm 0}p{margin:2mm 0}.lead{font-size:12pt}table{width:100%;border-collapse:collapse;margin:3mm 0 7mm;table-layout:auto}th,td{border:1px solid #333;padding:1.8mm 1.4mm;text-align:center;vertical-align:middle}th{font-weight:normal;background:#f4f6f8}.stats-table{font-size:9pt}.roster-lines{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5mm 6mm}.roster-lines span{break-inside:avoid}.keep{break-inside:avoid}.event-group table{font-size:9pt}.event-group td,.event-group th{padding:1.4mm .8mm}.preline{white-space:pre-line}.footer-note{text-align:center;color:#777;margin-top:8mm}.accent{color:#185b99;font-weight:bold}@media print{.cover{print-color-adjust:exact;-webkit-print-color-adjust:exact}.page{break-before:page}.keep{break-inside:avoid}}</style></head><body>
  <section class="cover"><p class="kicker">${esc(state.event.school)}</p><h1>${esc(state.orderbook.slogan)}</h1><h2>—— ${esc(state.event.name)}</h2><p class="date">${formatDate(state.event.dateStart)} - ${formatDate(state.event.dateEnd)}</p><p class="school">${esc(state.event.school)}</p></section>
  <section class="page toc"><h2>目　录</h2><ol><li><span>一、运动会活动方案</span><span>自动生成</span></li><li><span>二、运动会特定规则</span><span>自动生成</span></li>${officialsNumber?`<li><span>${chineseNumber[officialsNumber]}、工作人员名单</span><span>教师补充</span></li>`:''}${ceremonyNumber?`<li><span>${chineseNumber[ceremonyNumber]}、开闭幕式方案</span><span>教师补充</span></li>`:''}<li><span>${chineseNumber[teamNumber]}、代表队人数统计表</span><span>自动生成</span></li><li><span>${chineseNumber[eventNumber]}、项目人数统计表</span><span>自动生成</span></li><li><span>${chineseNumber[rosterNumber]}、代表队名单</span><span>自动生成</span></li><li><span>${chineseNumber[scheduleNumber]}、竞赛日程表</span><span>自动生成</span></li><li><span>${chineseNumber[groupNumber]}、竞赛分组表</span><span>自动生成</span></li></ol></section>
  <section class="page"><h2>一、${esc(state.event.name)}活动方案</h2><p class="lead"><b>比赛时间：</b>${formatDate(state.event.dateStart)}至${formatDate(state.event.dateEnd)}，每天 ${esc(state.event.morningStart)}—${esc(state.event.morningEnd)}、${esc(state.event.afternoonStart)}—${esc(state.event.afternoonEnd)}</p><p><b>比赛地点：</b>${esc(state.event.venue)}</p><p><b>主办部门：</b>${esc(state.event.organizer)}</p><h3>参赛单位和项目</h3><p>本届运动会共有 ${state.classes.length} 个参赛班级、${total.registered} 名运动员，设置 ${projects.length} 个组别项目，共 ${total.entries} 个报名人次。</p><h3>报名要求</h3><p>每名运动员默认限报 ${state.rules.maxItems} 项；每班每个单项默认限报 ${state.rules.classLimit} 人，各竞赛组的特殊限额以报名系统显示为准。班主任须在报名截止前完成核对与提交。</p><h3>安全要求</h3><p>各班主任为本班安全责任人。运动员应提前检录、充分热身并佩戴号码布；投掷区、跳跃区和跑道应分区管理，非工作人员不得进入比赛区域。</p></section>
  <section class="page"><h2>二、${esc(state.event.name)}特定规则</h2><h3>一、检录与号码</h3><p>各项目按编定时间提前检录。运动员参赛须佩戴号码布；号码按最小年级开始，从 <span class="accent">${String(state.rules.bibStart).padStart(state.rules.bibDigits,'0')}</span> 起连续编排，全校不重复。</p><h3>二、分组与竞赛</h3><p>径赛按 ${state.rules.lanes} 条跑道自动分组并尽量分散同班运动员；田赛按序号参加。老师可在最终发布前通过时间轴拖动项目，所有调整自动写入本秩序册。</p><h3>三、兼项安排</h3><p>同一运动员两个项目原则上间隔不少于 ${state.rules.interval} 分钟；如现场需要调整，以裁判组最终通知为准。</p></section>
  ${optionalOfficials}${optionalCeremony}
  <section class="page"><h2>${chineseNumber[teamNumber]}、代表队人数统计表</h2><table><thead><tr><th>代表队</th><th>男子</th><th>女子</th><th>运动员小计</th><th>领队</th></tr></thead><tbody>${teamStats}<tr><th>总计</th><th>${classes.reduce((n,c)=>n+registered(c).filter(s=>s.gender==='男').length,0)}</th><th>${classes.reduce((n,c)=>n+registered(c).filter(s=>s.gender==='女').length,0)}</th><th>${total.registered}</th><th></th></tr></tbody></table></section>
  <section class="page"><h2>${chineseNumber[eventNumber]}、项目人数统计表</h2><table class="stats-table"><thead><tr><th>组别</th>${eventNames.map(name=>`<th>${esc(name)}</th>`).join('')}<th>总计</th></tr></thead><tbody>${eventStats}</tbody></table></section>
  <section class="page"><h2 class="section-title">${chineseNumber[rosterNumber]}、代 表 队 名 单</h2>${rosters}</section>
  <section class="page"><h2 class="section-title">${chineseNumber[scheduleNumber]}、竞 赛 日 程 表</h2><p class="lead">${formatDate(state.event.dateStart)}　${esc(state.event.venue)}</p>${scheduleTables}</section>
  <section class="page"><h2 class="section-title">${chineseNumber[groupNumber]}、竞 赛 分 组 表</h2>${groupTables}</section><p class="footer-note">${esc(state.event.school)} · ${esc(state.event.name)}</p></body></html>`;
}
function sortedScheduleData() {
  return [...state.schedule].sort((a,b)=>scheduleDate(a).localeCompare(scheduleDate(b))||scheduleTime(a).localeCompare(scheduleTime(b))||a.venue.localeCompare(b.venue,'zh-CN'));
}
function documentShell(title,body,{landscape=false}={}) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(state.event.name)}-${esc(title)}</title><style>@page{size:A4 ${landscape?'landscape':'portrait'};margin:12mm}*{box-sizing:border-box}body{margin:0;color:#111;font-family:"SimSun","Microsoft YaHei",sans-serif;font-size:10pt}header.doc-head{text-align:center;margin-bottom:6mm}header.doc-head h1{font-size:19pt;letter-spacing:.12em;margin:0 0 2mm}header.doc-head p{margin:0;color:#444}.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm 5mm;margin:0 0 4mm}.meta span{border-bottom:1px solid #777;padding:1.5mm 0}.page{break-before:page}.sheet{break-inside:avoid;min-height:260mm}.sheet.landscape{min-height:180mm}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #222;text-align:center;padding:2mm 1mm;height:9mm;vertical-align:middle}th{background:#f1f3f5;font-weight:700}.left{text-align:left}.blank{height:13mm}.members{font-size:8.5pt;line-height:1.35}.note{margin-top:4mm;color:#444;font-size:9pt}.signatures{display:grid;grid-template-columns:repeat(3,1fr);gap:10mm;margin-top:7mm}.signatures span{border-bottom:1px solid #555;padding-bottom:3mm}.version{text-align:right;color:#666;font-size:8pt;margin-top:4mm}@media print{th{print-color-adjust:exact;-webkit-print-color-adjust:exact}.sheet{break-after:page}.sheet:last-child{break-after:auto}}</style></head><body>${body}</body></html>`;
}
function documentHeader(title,subtitle='') {
  return `<header class="doc-head"><h1>${esc(title)}</h1><p>${esc(state.event.school)} · ${esc(state.event.name)}${subtitle?` · ${esc(subtitle)}`:''}</p></header>`;
}
function scheduleMeta(item) {
  return `<div class="meta"><span><b>日期：</b>${formatDate(scheduleDate(item))}</span><span><b>时间：</b>${scheduleTime(item)}</span><span><b>场地：</b>${esc(item.venue)}</span><span><b>组次：</b>${esc(item.group)} ${esc(item.projectName)} ${esc(item.heatName)}</span></div>`;
}
function participantName(athlete) {
  return athlete.members?.length?athlete.members.map(member=>member.name).join('、'):athlete.name;
}
function checkinSheetsHtml() {
  const pages=sortedScheduleData().map((item,index)=>`<section class="sheet ${index?'page':''}">${documentHeader('运动会检录表',`${item.group}${item.projectName}`)}${scheduleMeta(item)}<table><thead><tr><th style="width:8%">${item.type==='径赛'?'道次':'序号'}</th><th style="width:13%">号码</th><th style="width:18%">${item.nature==='团体'?'队员姓名':'姓名'}</th><th style="width:15%">班级</th><th style="width:10%">已到</th><th style="width:10%">缺席</th><th style="width:14%">检录签字</th><th>备注</th></tr></thead><tbody>${item.athletes.map((athlete,lane)=>`<tr><td>${lane+1}</td><td>${esc(athlete.bib)}</td><td class="${athlete.members?'members':''}">${esc(participantName(athlete))}</td><td>${esc(athlete.className)}</td><td>□</td><td>□</td><td></td><td></td></tr>`).join('')}${Array.from({length:Math.max(0,8-item.athletes.length)},()=>'<tr><td></td><td></td><td></td><td></td><td>□</td><td>□</td><td></td><td></td></tr>').join('')}</tbody></table><p class="note">检录说明：建议比赛前 20 分钟开始检录。未到请在“缺席”栏勾选；替换、兼项或号码异常写入备注并由检录长确认。</p><div class="signatures"><span>检录员：</span><span>带队教师：</span><span>检录长：</span></div><p class="version">秩序册 v${state.versions.orderbookVersion} · 第 ${index+1}/${state.schedule.length} 页</p></section>`).join('');
  return documentShell('检录表',pages);
}
function recordColumns(item) {
  if(item.type==='径赛') return ['成绩','名次','DNS / DNF / DQ','备注'];
  if(item.resultType==='远度'||item.resultType==='高度') return ['第一次','第二次','第三次','最好成绩','名次','备注'];
  if(item.resultType==='胜负') return ['对手 / 场次','比分','胜负','积分','名次','备注'];
  return ['第一成绩','第二成绩','第三成绩','最好成绩','名次','备注'];
}
function recordSheetsHtml() {
  const pages=sortedScheduleData().map((item,index)=>{const columns=recordColumns(item);return `<section class="sheet ${index?'page':''}">${documentHeader('比赛记录表',`${item.group}${item.projectName}`)}${scheduleMeta(item)}<table><thead><tr><th style="width:7%">${item.type==='径赛'?'道次':'序号'}</th><th style="width:11%">号码</th><th style="width:15%">${item.nature==='团体'?'代表队 / 队员':'姓名'}</th><th style="width:13%">班级</th>${columns.map(column=>`<th>${column}</th>`).join('')}</tr></thead><tbody>${item.athletes.map((athlete,lane)=>`<tr><td>${lane+1}</td><td>${esc(athlete.bib)}</td><td class="${athlete.members?'members':''}">${esc(participantName(athlete))}</td><td>${esc(athlete.className)}</td>${columns.map(()=>'<td class="blank"></td>').join('')}</tr>`).join('')}${Array.from({length:Math.max(0,8-item.athletes.length)},()=>`<tr>${Array.from({length:4+columns.length},()=>'<td class="blank"></td>').join('')}</tr>`).join('')}</tbody></table><p class="note">成绩单位：${esc(item.resultType||'成绩')}。径赛特殊状态可填写 DNS（未出发）、DNF（未完成）、DQ（取消资格）。并列、破纪录及裁判处理请在备注中注明。</p><div class="signatures"><span>记录员：</span><span>主裁判：</span><span>总裁判长：</span></div><p class="version">秩序册 v${state.versions.orderbookVersion} · 第 ${index+1}/${state.schedule.length} 页</p></section>`;}).join('');
  return documentShell('比赛记录表',pages,{landscape:true});
}
function scheduleSheetHtml() {
  const rows=sortedScheduleData();
  const body=`<section class="sheet landscape">${documentHeader('竞赛日程表')}<table><thead><tr><th style="width:5%">序</th><th style="width:12%">日期</th><th style="width:8%">时间</th><th style="width:14%">竞赛组</th><th style="width:14%">项目</th><th style="width:10%">赛次</th><th style="width:9%">性质</th><th style="width:16%">场地</th><th style="width:7%">人数/队</th><th>检录</th></tr></thead><tbody>${rows.map((item,index)=>`<tr><td>${index+1}</td><td>${formatDate(scheduleDate(item))}</td><td>${scheduleTime(item)}</td><td>${esc(item.group)}</td><td>${esc(item.projectName)}</td><td>${esc(item.heatName)}</td><td>${esc(item.nature||'个人')}</td><td>${esc(item.venue)}</td><td>${item.athletes.length}</td><td>赛前20分钟</td></tr>`).join('')}</tbody></table><p class="note">本表按日期、时间和场地排序。现场临时调整须经总裁判确认，并同步通知检录、场地与广播岗位。</p><p class="version">秩序册 v${state.versions.orderbookVersion}</p></section>`;
  return documentShell('竞赛日程表',body,{landscape:true});
}
function bibRosterHtml() {
  assignBibs(); const students=sortedClasses().flatMap(classInfo=>classInfo.students.filter(student=>student.items.length).map(student=>({classInfo,student})));
  const body=`<section class="sheet landscape">${documentHeader('号码与运动员名单')}<table><thead><tr><th style="width:6%">序</th><th style="width:10%">号码</th><th style="width:11%">姓名</th><th style="width:7%">性别</th><th style="width:16%">班级</th><th style="width:13%">班主任</th><th>报名项目</th></tr></thead><tbody>${students.map(({classInfo,student},index)=>`<tr><td>${index+1}</td><td><b>${esc(student.bib)}</b></td><td>${esc(student.name)}</td><td>${esc(student.gender)}</td><td>${esc(classInfo.name)}</td><td>${esc(classInfo.teacher)}</td><td class="left">${student.items.map(id=>{const project=getProject(id);return project?`${esc(project.name)}（${esc(project.group)}）`:'';}).filter(Boolean).join('、')}</td></tr>`).join('')}</tbody></table><p class="note">号码从 ${String(state.rules.bibStart).padStart(state.rules.bibDigits,'0')} 起，按最小年级、班级顺序连续编排，全校不重复。</p><p class="version">秩序册 v${state.versions.orderbookVersion}</p></section>`;
  return documentShell('号码与运动员名单',body,{landscape:true});
}
function documentsReady() {
  return Boolean(state.orderbookGeneratedAt)&&!orderbookIsStale()&&!scheduleIsStale()&&!detectScheduleConflicts().length;
}
function downloadHtmlDocument(filename,html,message) {
  if(!documentsReady()) { toast('表册数据已变化，请先完成无冲突编排并重新生成秩序册'); return; }
  const link=document.createElement('a'); link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})); link.download=filename; link.click(); URL.revokeObjectURL(link.href); toast(message||`${filename} 已下载`);
}
async function downloadOrderbook() {
  if(orderbookIsStale()) { toast('当前秩序册已过期，请先生成新版本'); return; }
  if(!documentsReady()) { toast('请先完成无冲突编排并生成当前版本秩序册'); return; }
  if(publicDemoMode) {
    toast('公开体验版不上传数据生成 Word；请使用“打印 / 另存为 PDF”，或下载下方的 HTML 表册。');
    return;
  }
  toast('正在生成可编辑 Word，请稍候…');
  try {
    const response=await fetch('/api/orderbook/docx',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(state)});
    if(!response.ok){const data=await response.json().catch(()=>({}));throw new Error(data.error||'Word 生成失败');}
    const blob=await response.blob(), disposition=response.headers.get('content-disposition')||'', encoded=disposition.match(/filename\*=UTF-8''([^;]+)/)?.[1];
    const filename=encoded?decodeURIComponent(encoded):`${state.event.name}-秩序册-v${state.versions.orderbookVersion}.docx`;
    const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    toast('可编辑 Word 已下载');
  } catch(error) { toast(error.message||'Word 生成失败'); }
}

async function refreshCapabilities() {
  if(publicDemoMode) return;
  try { const response=await fetch('/api/health',{cache:'no-store'}); if(response.ok) capabilities={...capabilities,...await response.json()}; } catch {}
}
async function load2025Fixture() {
  try {
    const response=await fetch('/api/validation-fixture/2025',{cache:'no-store'});
    if(!response.ok) throw new Error('本机验收数据不可用');
    const fixture=await response.json(), base=initialState();
    state={...base,...fixture,workflowVersion:8,view:'wizard',role:'admin',wizardStep:4,maxUnlocked:6,status:'closed',activeClassId:fixture.classes[0]?.id,registrationMode:'classes',scheduleHistory:[],scheduleView:'list',scheduleDateFilter:fixture.event.dateStart,orderbookGeneratedAt:null,versions:{...base.versions,sourceRevision:1,scheduleRevision:1,scheduleSourceRevision:1,documentRevision:1,orderbookVersion:0,generatedSourceRevision:0,generatedScheduleRevision:0,generatedDocumentRevision:0,lastChangeReason:'载入 2025 年真实验收数据'}};
    assignBibs();saveWorkspace();render();toast('2025 年真实赛事已载入并完成自动对账');
  } catch(error) { toast(error.message||'验收数据载入失败'); }
}

document.addEventListener('click', event=>{
  const target=event.target.closest('button,a'); if(!target) return;
  if(target.id==='modalClose') { closeModal(); return; }
  if(target.dataset.view) { event.preventDefault(); state.view=target.dataset.view; if(state.view==='wizard'&&state.role==='teacher') state.view='teacher'; saveWorkspace(); render(); if(innerWidth<780) $('#sidebar').classList.remove('open'); return; }
  if(target.dataset.step) { goStep(Number(target.dataset.step)); return; }
  if(target.dataset.registrationMode) { state.registrationMode=target.dataset.registrationMode; renderRegistrations(); return; }
  if(target.dataset.scheduleView) { state.scheduleView=target.dataset.scheduleView; saveWorkspace(); render(); return; }
  if(target.dataset.scheduleDateFilter) { state.scheduleDateFilter=target.dataset.scheduleDateFilter; saveWorkspace(); render(); return; }
  if(target.dataset.projectFilter) { state.projectFilter=target.dataset.projectFilter; saveWorkspace(); render(); return; }
  if(target.dataset.classId) { state.activeClassId=target.dataset.classId; state.registrationMode='roster'; state.view='registrations'; render(); return; }
  if(target.dataset.editClass!==undefined) { openModal('class',{index:Number(target.dataset.editClass)}); return; }
  if(target.dataset.deleteClass!==undefined) { const index=Number(target.dataset.deleteClass), item=state.classes[index]; if(state.classes.length===1){toast('至少保留一个参赛班级');return;} if(classStats(item).entries){toast(`${item.name}已有报名，不能直接删除`);return;} state.classes.splice(index,1); syncCompetitionGroups(); touchSource(`删除${item.name}`); saveWorkspace(); render(); return; }
  if(target.dataset.toggleGroup) { const group=state.competitionGroups.find(item=>item.id===target.dataset.toggleGroup); if(!group)return; const entries=state.classes.filter(item=>item.grade===group.grade).flatMap(item=>item.students.filter(student=>student.gender===group.gender).flatMap(student=>student.items)).length; if(group.enabled&&entries){toast(`${groupLabel(group)}已有 ${entries} 条报名，不能直接停用`);return;} group.enabled=!group.enabled; touchSource(`${groupLabel(group)}${group.enabled?'参加':'不参加'}本届运动会`); saveWorkspace(); render(); return; }
  if(target.dataset.matrixGroup) { const group=state.competitionGroups.find(item=>item.id===target.dataset.matrixGroup), name=target.dataset.matrixProject; if(!group)return; let project=groupProject(group,name); if(project?.enabled){const entries=state.classes.flatMap(item=>item.students.flatMap(student=>student.items)).filter(id=>id===project.id).length;if(entries){toast(`${groupLabel(group)}${name}已有 ${entries} 条报名，不能直接取消`);return;}project.enabled=false;}else if(project) project.enabled=true; else {const base=state.projects.find(item=>item.name===name);project={...base,id:`matrix-${Date.now()}-${Math.random().toString(16).slice(2)}`,group:groupLabel(group),enabled:true};state.projects.push(project);} touchSource(`${groupLabel(group)}${project.enabled?'启用':'停用'}${name}`); saveWorkspace(); render(); return; }
  if(target.dataset.editProject!==undefined) { openModal('project',{index:Number(target.dataset.editProject)}); return; }
  if(target.dataset.toggleProjectStatus!==undefined) { const project=state.projects[Number(target.dataset.toggleProjectStatus)], entries=state.classes.flatMap(item=>item.students.flatMap(student=>student.items)).filter(id=>id===project.id).length; if(project.enabled&&entries){toast(`${project.group}${project.name}已有 ${entries} 条报名，不能直接停用`);return;} project.enabled=!project.enabled; touchSource(`${project.group}${project.name}${project.enabled?'启用':'停用'}`); saveWorkspace(); render(); toast(`${project.name}已${project.enabled?'启用':'停用'}，班主任端已同步`); return; }
  if(target.dataset.pickStudent) { const [classId,studentId]=target.dataset.pickStudent.split('|'); openModal('projectPicker',{classId,studentId}); return; }
  if(target.dataset.toggleEntry) { const [classId,studentId,projectId]=target.dataset.toggleEntry.split('|'); toast(toggleRegistration(classId,studentId,projectId)); openModal('projectPicker',{classId,studentId}); return; }
  if(target.dataset.removeEntry) { const [classId,studentId,projectId]=target.dataset.removeEntry.split('|'); toast(toggleRegistration(classId,studentId,projectId)); render(); return; }
  if(target.dataset.submitClass) { const classInfo=getClass(target.dataset.submitClass); if(!classStats(classInfo).entries){toast('本班还没有选择任何项目');return;} classInfo.submitted=true; saveWorkspace(); render(); toast(`${classInfo.name}报名已提交`); return; }
  if(target.dataset.switchRole) { state.role=target.dataset.switchRole; state.view=state.role==='teacher'?'teacher':'wizard'; closeModal(); saveWorkspace(); render(); toast(state.role==='teacher'?'已进入班主任端':'已返回管理员端'); return; }
  const action=target.dataset.action; if(!action) return;
  if(action==='close-modal') closeModal();
  if(action==='previous-step') goStep(state.wizardStep-1);
  if(action==='next-step' && saveCurrentStep()) unlockNext();
  if(action==='new-class') openModal('class');
  if(action==='batch-classes') openModal('gradeBatch');
  if(action==='new-project') openModal('project');
  if(action==='open-import') $('#importFile').click();
  if(action==='download-template') csvDownload('运动会学生名单模板.csv',[['学号','姓名','班级','性别'],['10301','张子恒','高一（3）班','男']]);
  if(action==='apply-template') { if(totals().entries){toast('已有报名数据，不能直接覆盖项目模板');return;} applyCommonTemplate(); saveWorkspace(); render(); toast('已为所有启用竞赛组恢复常用田径模板'); }
  if(action==='open-registration') { const issues=readinessIssues(); if(issues.length){toast(issues[0]);return;} state.status='registration'; state.maxUnlocked=Math.max(state.maxUnlocked,4); state.wizardStep=4; saveWorkspace(); render(); toast('班主任报名入口已开放'); }
  if(action==='switch-teacher') { state.role='teacher'; state.view='teacher'; saveWorkspace(); render(); }
  if(action==='ask-close-registration') openModal('closeRegistration');
  if(action==='close-registration') { state.status='closed'; state.maxUnlocked=Math.max(state.maxUnlocked,5); closeModal(); saveWorkspace(); render(); toast('报名已关闭，可以开始编排'); }
  if(action==='reopen-registration') { state.status='registration'; state.wizardStep=4; saveWorkspace(); render(); toast('班主任报名入口已重新开放；若修改报名，旧编排将自动失效'); }
  if(action==='go-schedule') { state.maxUnlocked=Math.max(state.maxUnlocked,5); goStep(5); }
  if(action==='generate-schedule') { const issues=readinessIssues(); if(state.status==='registration'||state.status==='draft'){toast('请先关闭班主任报名');return;} if(issues.length){toast(issues[0]);return;} generateSchedule(); render(); toast(`已生成 ${state.schedule.length} 个项目/组次`); }
  if(action==='restore-fixture-schedule') { if(!canRestoreFixtureSchedule()){toast('原始编排已被调整，请重新生成编排');return;} state.versions.scheduleSourceRevision=sourceRevision(); state.versions.lastChangeReason='恢复去年原始编排'; saveWorkspace(); render(); toast('去年原始编排已恢复，可以继续确认'); }
  if(action==='undo-schedule') { if(undoSchedule()){render();toast('已撤销上一次编排调整');} }
  if(action==='show-conflicts') openModal('conflicts');
  if(action==='confirm-schedule') { if(!state.schedule.length||scheduleIsStale()||detectScheduleConflicts().length){toast('编排尚未满足确认条件');return;} state.status='scheduled'; state.maxUnlocked=Math.max(state.maxUnlocked,6); state.wizardStep=6; saveWorkspace(); render(); toast('编排已锁定，可以生成秩序册'); }
  if(action==='generate-orderbook') { if(!state.schedule.length||scheduleIsStale()||detectScheduleConflicts().length){toast('请先完成有效且无冲突的编排');return;} state.status='orderbook'; state.orderbookGeneratedAt=new Date().toLocaleString('zh-CN',{hour12:false}); state.versions.orderbookVersion=Number(state.versions.orderbookVersion||0)+1; state.versions.generatedSourceRevision=sourceRevision(); state.versions.generatedScheduleRevision=scheduleRevision(); state.versions.generatedDocumentRevision=Number(state.versions.documentRevision||1); state.orderbook.history.push({version:state.versions.orderbookVersion,generatedAt:state.orderbookGeneratedAt,sourceRevision:sourceRevision(),scheduleRevision:scheduleRevision()}); saveWorkspace(); render(); toast(`第 ${state.versions.orderbookVersion} 版秩序册已生成`); }
  if(action==='edit-orderbook') openModal('orderbookSettings');
  if(action==='download-orderbook') downloadOrderbook();
  if(action==='load-2025-fixture') load2025Fixture();
  if(action==='download-checkin') downloadHtmlDocument(`${state.event.name}-检录表-v${state.versions.orderbookVersion}.html`,checkinSheetsHtml(),'检录表已下载，每个组次单独一页');
  if(action==='download-records') downloadHtmlDocument(`${state.event.name}-比赛记录表-v${state.versions.orderbookVersion}.html`,recordSheetsHtml(),'比赛记录表已下载，已按项目类型生成填写栏');
  if(action==='download-schedule-sheet') downloadHtmlDocument(`${state.event.name}-竞赛日程表-v${state.versions.orderbookVersion}.html`,scheduleSheetHtml(),'竞赛日程表已下载');
  if(action==='download-bib-roster') downloadHtmlDocument(`${state.event.name}-号码与运动员名单-v${state.versions.orderbookVersion}.html`,bibRosterHtml(),'号码与运动员名单已下载');
  if(action==='print-orderbook') { if(orderbookIsStale()||scheduleIsStale()){toast('当前秩序册已过期，请先生成新版本');return;} const win=window.open('','_blank'); if(win){win.document.write(orderbookHtml());win.document.close();win.focus();setTimeout(()=>win.print(),250);} }
  if(action==='add-student') openModal('student',{classId:state.activeClassId});
  if(action==='finish-picking') { closeModal(); render(); }
  if(action==='back-classes') { state.registrationMode='classes'; state.view=state.role==='teacher'?'teacher':'registrations'; render(); }
  if(action==='go-wizard-registration') { state.view='wizard'; state.wizardStep=4; render(); }
  if(action==='resume-wizard') { state.view='wizard'; state.wizardStep=Math.min(state.maxUnlocked,5); render(); }
  if(action==='export-registrations') csvDownload('全校运动会报名汇总.csv',[['班级','姓名','学号','性别','项目'],...state.classes.flatMap(classInfo=>classInfo.students.flatMap(student=>student.items.map(id=>[classInfo.name,student.name,student.id,student.gender,getProject(id)?.name||'已停用项目'])))]);
  if(action==='print-summary') window.print();
  if(action==='reset-demo') { localStorage.removeItem(workspaceKey); legacyWorkspaceKeys.forEach(key=>localStorage.removeItem(key)); state=initialState(); closeModal(); render(); toast('演示数据已重置'); }
  if(action==='demo-schedule') { state.status='closed'; state.maxUnlocked=5; state.wizardStep=5; state.view='wizard'; state.role='admin'; generateSchedule(); closeModal(); render(); toast('已载入自动编排底稿，可直接拖动项目'); }
});

document.addEventListener('submit', event=>{
  const form=event.target; if(!['eventForm','rulesForm','classForm','gradeBatchForm','projectForm','studentForm','orderbookForm'].includes(form.id)) return; event.preventDefault();
  if(form.id==='eventForm' || form.id==='rulesForm') { if(saveCurrentStep()) unlockNext(); return; }
  const data=Object.fromEntries(new FormData(form).entries());
  if(form.id==='orderbookForm') {
    state.orderbook.slogan=data.slogan.trim(); state.orderbook.officials=data.officials.trim(); state.orderbook.ceremony=data.ceremony.trim();
    state.orderbook.includeOfficials=form.elements.includeOfficials.checked; state.orderbook.includeCeremony=form.elements.includeCeremony.checked;
    touchDocument('秩序册封面或文字资料发生变化'); closeModal(); saveWorkspace(); render(); toast('秩序册资料已保存；旧版本已标记为过期'); return;
  }
  if(form.id==='classForm') {
    const index=form.dataset.index, existing=index===''?null:state.classes[Number(index)];
    if(existing&&existing.grade!==data.grade&&classStats(existing).entries){toast('该班已有报名，不能直接更换年级');return;}
    if(index==='') state.classes.push({id:`class-${Date.now()}`,grade:data.grade,name:data.name.trim(),teacher:data.teacher.trim(),submitted:false,students:[]});
    else Object.assign(existing,{grade:data.grade,name:data.name.trim(),teacher:data.teacher.trim()});
    syncCompetitionGroups(); touchSource(`${data.name.trim()}班级信息发生变化`); closeModal(); saveWorkspace(); render(); toast('班级信息已保存');
  }
  if(form.id==='gradeBatchForm') {
    const count=Number(data.count), start=Number(data.start), grade=data.grade, numericMap={'四年级':4,'五年级':5,'六年级':6,'七年级':7,'八年级':8,'九年级':9}; let added=0;
    for(let offset=0;offset<count;offset++) { const number=start+offset, name=data.format==='numeric'&&numericMap[grade]?`${numericMap[grade]}${String(number).padStart(2,'0')}班`:`${grade}（${number}）班`; if(state.classes.some(item=>item.name===name))continue; state.classes.push({id:`batch-${Date.now()}-${offset}`,grade,name,teacher:'待填写',submitted:false,students:[]}); added++; }
    syncCompetitionGroups(); touchSource(`批量生成${grade}${added}个班级`); closeModal(); saveWorkspace(); render(); toast(`已生成 ${added} 个班级，重名班级已跳过`);
  }
  if(form.id==='projectForm') {
    const index=form.dataset.index, previous=index===''?null:state.projects[Number(index)];
    const existingEntries=previous?state.classes.flatMap(item=>item.students.flatMap(student=>student.items)).filter(id=>id===previous.id).length:0;
    if(existingEntries&&(previous.name!==data.name.trim()||previous.group!==data.group)){toast(`该项目已有 ${existingEntries} 条报名，不能直接更改名称或组别`);return;}
    const project={id:previous?.id||`project-${Date.now()}`,key:previous?.key||`custom-${Date.now()}`,name:data.name.trim(),category:data.category,type:data.type,nature:data.nature,resultType:data.resultType,group:data.group,venue:data.venue.trim(),rounds:data.rounds,maxPerClass:Number(data.maxPerClass),teamSize:Number(data.teamSize||1),duration:Number(data.duration||20),recommended:previous?.recommended??false,enabled:previous?.enabled??true};
    if(index==='') state.projects.push(project); else state.projects[Number(index)]=project;
    touchSource(`${project.group}${project.name}设置发生变化`); closeModal(); saveWorkspace(); render(); toast(`${project.name}已保存，班主任端已同步`);
  }
  if(form.id==='studentForm') {
    const classInfo=getClass(form.dataset.classId), studentId=(data.studentId||'').trim()||`${classInfo.id.replace(/\D/g,'')||'9'}${String(Date.now()).slice(-4)}`;
    if(classInfo.students.some(student=>student.id===studentId)){toast('该学号已经存在');return;}
    const student={id:studentId,name:data.name.trim(),gender:data.gender,items:[]}; classInfo.students.push(student); classInfo.submitted=false; touchSource(`${classInfo.name}新增学生${student.name}`); closeModal(); saveWorkspace(); render(); openModal('projectPicker',{classId:classInfo.id,studentId}); toast(`${student.name}已加入班级`);
  }
});

function parseCsvRow(line) { const cells=[]; let value='',quoted=false; for(let i=0;i<line.length;i++){const char=line[i];if(char==='"'){if(quoted&&line[i+1]==='"'){value+='"';i++;}else quoted=!quoted;}else if(char===','&&!quoted){cells.push(value.trim());value='';}else value+=char;}cells.push(value.trim());return cells; }
$('#importFile').addEventListener('change', async event=>{
  const file=event.target.files[0]; if(!file) return; const rows=(await file.text()).replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean).map(parseCsvRow), headers=rows.shift()||[], at=name=>headers.indexOf(name);
  if(['学号','姓名','班级','性别'].some(name=>at(name)<0)){toast('表头需包含：学号、姓名、班级、性别');event.target.value='';return;}
  let added=0; rows.forEach(row=>{const className=row[at('班级')], id=row[at('学号')], name=row[at('姓名')], gender=row[at('性别')]; if(!className||!name)return; let classInfo=state.classes.find(item=>item.name===className); if(!classInfo){classInfo={id:`class-${Date.now()}-${added}`,grade:className.slice(0,2),name:className,teacher:'待填写',submitted:false,students:[]};state.classes.push(classInfo);} const studentId=id||`${classInfo.id}-${classInfo.students.length+1}`;if(!classInfo.students.some(student=>student.id===studentId)){classInfo.students.push({id:studentId,name,gender:gender||'男',items:[]});added++;}});
  syncCompetitionGroups(); if(added) touchSource(`批量导入${added}名学生`); saveWorkspace(); render(); toast(`已导入 ${added} 名学生，重复学号已跳过`); event.target.value='';
});
document.addEventListener('input',event=>{if(event.target.id==='registrationSearch'){const term=event.target.value.trim();$$('#registrationBody tr').forEach(row=>row.hidden=Boolean(term&&!row.textContent.includes(term)));}});
document.addEventListener('change',event=>{
  if(event.target.dataset.groupMax){const group=state.competitionGroups.find(item=>item.id===event.target.dataset.groupMax);if(group){group.maxItems=Number(event.target.value);touchSource(`${groupLabel(group)}个人限报规则发生变化`);saveWorkspace();toast('竞赛组限报规则已同步');}}
  if(event.target.dataset.groupClassLimit){const group=state.competitionGroups.find(item=>item.id===event.target.dataset.groupClassLimit);if(group){group.classLimit=Number(event.target.value);touchSource(`${groupLabel(group)}单项限报规则发生变化`);saveWorkspace();toast('竞赛组限报规则已同步');}}
  if(event.target.dataset.scheduleDate){const item=state.schedule.find(entry=>entry.id===event.target.dataset.scheduleDate);if(item){moveScheduleItem(item.id,event.target.value,scheduleTime(item),item.venue);render();toast('比赛日期已调整，冲突检查已更新');}}
  if(event.target.dataset.scheduleTime){const item=state.schedule.find(entry=>entry.id===event.target.dataset.scheduleTime);if(item){moveScheduleItem(item.id,scheduleDate(item),event.target.value,item.venue);render();toast('比赛时间已调整，冲突检查已更新');}}
  if(event.target.dataset.scheduleVenue){const item=state.schedule.find(entry=>entry.id===event.target.dataset.scheduleVenue);if(item){moveScheduleItem(item.id,scheduleDate(item),scheduleTime(item),event.target.value);render();toast('比赛场地已调整，冲突检查已更新');}}
});
let draggedScheduleId=null;
document.addEventListener('dragstart',event=>{const card=event.target.closest('[data-schedule-id]');if(!card)return;draggedScheduleId=card.dataset.scheduleId;card.classList.add('dragging');event.dataTransfer?.setData('text/plain',draggedScheduleId);if(event.dataTransfer)event.dataTransfer.effectAllowed='move';});
document.addEventListener('dragover',event=>{const slot=event.target.closest('[data-drop-time]');if(!slot)return;event.preventDefault();slot.classList.add('drag-over');if(event.dataTransfer)event.dataTransfer.dropEffect='move';});
document.addEventListener('dragleave',event=>{const slot=event.target.closest('[data-drop-time]');if(slot&&!slot.contains(event.relatedTarget))slot.classList.remove('drag-over');});
document.addEventListener('drop',event=>{const slot=event.target.closest('[data-drop-time]');if(!slot)return;event.preventDefault();const id=draggedScheduleId||event.dataTransfer?.getData('text/plain');slot.classList.remove('drag-over');if(id){moveScheduleItem(id,slot.dataset.dropDate,slot.dataset.dropTime,slot.dataset.dropVenue);render();toast(`已调整到 ${formatDate(slot.dataset.dropDate)} ${slot.dataset.dropTime}，冲突检查已更新`);}draggedScheduleId=null;});
document.addEventListener('dragend',()=>{draggedScheduleId=null;$$('.dragging,.drag-over').forEach(element=>element.classList.remove('dragging','drag-over'));});

$('#userButton').addEventListener('click',()=>openModal('role'));
$('#rolePill').addEventListener('click',()=>openModal('role'));
$('#helpButton').addEventListener('click',()=>openModal('help'));
$('#eventSwitcher').addEventListener('click',()=>openModal('help'));
$('#menuToggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#modalBackdrop').addEventListener('click',closeModal);

restoreWorkspace();
render();
refreshCapabilities().then(()=>render());
