const h=React.createElement;
const {useState,useEffect,useRef}=React;
const paths={arrow:'M5 12h14m-6-6 6 6-6 6',up:'M6 18 18 6M8 6h10v10',code:'m8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18',mail:'M3 6h18v12H3z M3 7l9 7 9-7',menu:'M3 7h18M3 12h18M3 17h18',close:'M6 6l12 12M18 6 6 18',layers:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',github:'M9 19c-4 1-4-2-6-3m12 5v-4a4 4 0 0 0-1-3c4 0 7-2 7-6a5 5 0 0 0-1-4 5 5 0 0 0 0-4s-2 0-5 2a16 16 0 0 0-8 0C4 0 2 0 2 0a5 5 0 0 0 0 4 5 5 0 0 0-1 4c0 4 3 6 7 6a4 4 0 0 0-1 3v4'};
function icon(n,size=18){return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:paths[n]}))}
const projects=[
 {id:'todo',name:'Task List',type:'Productivity',desc:'Create tasks, mark them complete and filter your daily to-do list.',stack:['React','CSS','Local storage']},
 {id:'expense',name:'Expense Tracker',type:'Finance',desc:'Record expenses, filter categories and track spending totals.',stack:['React','JavaScript','CSS']},
 {id:'quiz',name:'Quiz Corner',type:'Learning',desc:'Answer multiple-choice questions and review your score at the end.',stack:['React','JavaScript','CSS']}
];
function Wire(){
 const project=(u,v)=>{let r=1.05+.36*Math.cos(3*u),x=(r+.22*Math.cos(v))*Math.cos(2*u),y=(r+.22*Math.cos(v))*Math.sin(2*u),z=.36*Math.sin(3*u)+.22*Math.sin(v);let a=.64,b=-.35;let Y=y*Math.cos(a)-z*Math.sin(a),Z=y*Math.sin(a)+z*Math.cos(a);let X=x*Math.cos(b)+Z*Math.sin(b);return [230+X*106,162+Y*82]};
 const line=(fn)=>Array.from({length:121},(_,i)=>{let [x,y]=fn(i/120*Math.PI*2);return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join(' ');
 return h('svg',{className:'wire',viewBox:'0 0 460 325','aria-label':'Procedural wireframe torus illustration',role:'img'},
  h('defs',null,h('pattern',{id:'grid',width:24,height:24,patternUnits:'userSpaceOnUse'},h('path',{d:'M24 0H0V24',fill:'none',stroke:'#729180',strokeOpacity:'.2',strokeWidth:'.7'}))),
  h('rect',{width:460,height:325,fill:'url(#grid)'}),
  h('g',{fill:'none',stroke:'#c7f477',strokeWidth:'.85'},Array.from({length:37},(_,i)=>h('path',{key:'u'+i,d:line(v=>project(i/37*Math.PI*2,v)),opacity:.68})),Array.from({length:15},(_,i)=>h('path',{key:'v'+i,d:line(u=>project(u,i/15*Math.PI*2)),opacity:.8}))),
  h('path',{d:'M29 60h12m-6-6v12 M417 239h12m-6-6v12',stroke:'#b7de76',strokeWidth:1,opacity:.75}));
}

function App(){
 const [filter,F]=useState('All'),[menu,M]=useState(false),[status,T]=useState('');
 function submit(e){e.preventDefault();const form=e.currentTarget;try{const messages=JSON.parse(localStorage.getItem('amar-portfolio-messages')||'[]');messages.push(Object.fromEntries(new FormData(form)));localStorage.setItem('amar-portfolio-messages',JSON.stringify(messages));T('Saved in this browser. No email was sent.');form.reset()}catch{T('Could not save in this browser.')}}
 const nav=(id,label)=>h('a',{href:'#'+id,onClick:()=>M(false)},label);
 return h(React.Fragment,null,
 h('header',{className:'site-header'},h('div',{className:'wrap header-inner'},h('a',{href:'#home',className:'brand'},h('span',{className:'brand-mark'},'A',h('em',null,'/')),h('span',null,'Amar',h('small',null,'Developer portfolio'))),h('button',{className:'menu-toggle',onClick:()=>M(!menu),'aria-label':'Toggle navigation','aria-expanded':menu},icon(menu?'close':'menu')),h('nav',{className:menu?'nav open':'nav'},nav('work','Selected work'),nav('about','About'),h('a',{href:'#contact',className:'nav-contact',onClick:()=>M(false)},'Get in touch ',icon('up',15))))),
 h('main',null,
 h('section',{id:'home',className:'hero wrap'},h('div',{className:'hero-copy'},h('div',{className:'eyebrow'},h('span',{className:'status-dot'}),' DEVELOPER PORTFOLIO'),h('h1',null,'Building for ',h('br'),h('em',null,'the web.')),h('p',{className:'intro'},'Hi, I’m Amar Shinde, a developer learning to build accessible, interactive web applications.'),h('div',{className:'actions'},h('a',{className:'button primary',href:'#work'},'Explore my work ',icon('arrow')),h('a',{className:'button secondary',href:'#contact'},'Contact me',icon('up',16)))),
 h('div',{className:'art-frame'},h('div',{className:'art-top'},h('span',null,'◈  GENERATIVE STUDY'),h('span',null,'01 / 03')),h(Wire),h('div',{className:'art-bottom'},h('span',null,'FIG. 01 — TORUS FORM'),h('span',null,'●  RENDERED')))),
 h('section',{id:'work',className:'work-section'},h('div',{className:'wrap'},h('div',{className:'section-kicker'},h('span',null,'01'),' / SELECTED WORK'),h('div',{className:'work-heading'},h('div',null,h('h2',null,'Project showcase'),h('p',null,'Three interactive web projects built for practice.')),h('div',{className:'filters'},...['All','Productivity','Finance','Learning'].map(x=>h('button',{key:x,className:filter===x?'active':'',onClick:()=>F(x),'aria-pressed':filter===x},x)))),
 h('div',{className:'project-grid'},...projects.filter(p=>filter==='All'||p.type===filter).map(p=>h('article',{className:'project-card',key:p.id},h('a',{className:'preview-button',href:'./project.html?id='+p.id,'aria-label':'Open '+p.name},h('img',{className:'project-image',src:'./images/'+p.id+'.svg',alt:p.name+' interface illustration'})),h('div',{className:'card-content'},h('div',{className:'card-meta'},h('span',null,p.type),h('span',null,'0'+(projects.indexOf(p)+1))),h('h3',null,p.name),h('p',null,p.desc),h('div',{className:'tags'},...p.stack.map(t=>h('span',{key:t},t))),h('a',{className:'text-link',href:'./project.html?id='+p.id},'Open project ',icon('arrow',16)))))))),
 h('section',{id:'about',className:'about wrap'},h('div',{className:'section-kicker'},h('span',null,'02'),' / ABOUT'),h('div',{className:'about-grid'},h('h2',null,'A little about me'),h('div',null,h('p',null,'I’m Amar, a developer learning full-stack web engineering. I enjoy building accessible interfaces and practical web applications.'),h('h3',null,'Technical stack'),h('div',{className:'tags stack'},...['JavaScript','HTML & CSS','React','Node.js','Express','SQL','Git & GitHub'].map(t=>h('span',{key:t},t)))))),
 h('section',{id:'contact',className:'contact-section'},h('div',{className:'wrap contact-grid'},h('div',null,h('div',{className:'section-kicker'},h('span',null,'03'),' / CONTACT'),h('h2',null,'Let’s connect'),h('p',null,'This demo saves messages in your browser. Connect a form service to receive messages online.')),h('form',{onSubmit:submit},h('label',null,'Your name',h('input',{name:'name',required:true,maxLength:100})),h('label',null,'Email address',h('input',{name:'email',type:'email',required:true})),h('label',null,'Message',h('textarea',{name:'message',required:true,minLength:10,maxLength:2000,rows:4})),h('button',{className:'button primary'},'Save message ',icon('arrow')),h('p',{role:'status'},status))))),
 h('footer',null,h('div',{className:'wrap footer-inner'},h('span',null,'© ',new Date().getFullYear(),' Amar Shinde'),h('a',{href:'#home'},'Back to top ↑'))));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));

