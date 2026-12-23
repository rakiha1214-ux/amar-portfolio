const h=React.createElement,{useState,useEffect}=React;
const id=new URLSearchParams(location.search).get('id');
const names={todo:'Task List',expense:'Expense Tracker',quiz:'Quiz Corner'};
const button=(text,fn,cls='')=>h('button',{type:'button',className:cls,onClick:fn},text);
function useSaved(key,initial){
 const [value,setValue]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??initial}catch{return initial}});
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}},[key,value]);
 return [value,setValue];
}
function Todo(){
 const [tasks,S]=useSaved('amar-tasks',[{id:1,text:'Explore the portfolio',done:false},{id:2,text:'Try a project',done:true}]);
 const [draft,D]=useState(''),[filter,F]=useState('All');
 function add(e){e.preventDefault();if(!draft.trim())return;S([...tasks,{id:Date.now(),text:draft.trim(),done:false}]);D('')}
 return h(React.Fragment,null,h('div',{className:'metrics'},...[[ 'Total',tasks.length],['Completed',tasks.filter(t=>t.done).length],['Remaining',tasks.filter(t=>!t.done).length]].map(([a,b])=>h('div',{className:'metric',key:a},h('span',null,a),h('strong',null,b)))),
 h('section',{className:'panel'},h('h2',null,'Your tasks'),h('form',{className:'form',onSubmit:add},h('label',null,'New task',h('input',{value:draft,onChange:e=>D(e.target.value),maxLength:120,required:true,placeholder:'What needs doing?'})),h('button',{className:'solid'},'Add task')),
 h('div',{className:'controls',style:{marginTop:18}},...['All','Active','Done'].map(x=>h('button',{key:x,className:filter===x?'active':'',onClick:()=>F(x)},x))),
 ...tasks.filter(t=>filter==='All'||(filter==='Done'?t.done:!t.done)).map(t=>h('div',{className:'demo-row',key:t.id},h('label',{className:'check-label'},h('input',{type:'checkbox',checked:t.done,onChange:()=>S(tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}),h('span',{style:{textDecoration:t.done?'line-through':'none'}},t.text)),button('Delete',()=>S(tasks.filter(x=>x.id!==t.id)))))));
}
function Expense(){
 const [items,S]=useSaved('amar-expenses',[]),[cat,C]=useState('All');
 const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n);
 function add(e){e.preventDefault();const f=new FormData(e.currentTarget),amount=Number(f.get('amount'));if(!Number.isFinite(amount)||amount<=0)return;S([...items,{id:Date.now(),name:f.get('name').trim(),amount,category:f.get('category'),day:f.get('day')}]);e.currentTarget.reset()}
 const list=items.filter(x=>cat==='All'||x.category===cat);
 return h(React.Fragment,null,h('div',{className:'metrics'},...[[ 'Total spending',money(items.reduce((s,x)=>s+x.amount,0))],['Entries',items.length],['Categories',new Set(items.map(x=>x.category)).size]].map(([a,b])=>h('div',{className:'metric',key:a},h('span',null,a),h('strong',null,b)))),
 h('section',{className:'panel'},h('h2',null,'Add expense'),h('form',{className:'form',onSubmit:add},h('label',null,'Description',h('input',{name:'name',required:true,maxLength:80})),h('label',null,'Amount (₹)',h('input',{name:'amount',type:'number',min:'.01',step:'.01',required:true})),h('label',null,'Category',h('select',{name:'category'},...['Food','Travel','Study','Other'].map(x=>h('option',{key:x},x)))),h('label',null,'Date',h('input',{name:'day',type:'date',defaultValue:new Date().toISOString().slice(0,10),required:true})),h('button',{className:'solid'},'Save expense'))),
 h('section',{className:'panel'},h('div',{className:'row'},h('h2',null,'Expense history'),h('select',{'aria-label':'Filter category',value:cat,onChange:e=>C(e.target.value)},...['All','Food','Travel','Study','Other'].map(x=>h('option',{key:x},x)))),
 !list.length&&h('p',{className:'muted'},'No expenses in this view.'),...list.map(x=>h('div',{className:'demo-row',key:x.id},h('div',null,h('strong',null,x.name),h('p',{className:'muted'},x.category+' · '+x.day)),h('div',{className:'controls'},money(x.amount),button('Delete',()=>S(items.filter(y=>y.id!==x.id))))))));
}
const questions=[
 ['Which language styles a web page?',['HTML','CSS','SQL','Git'],1],
 ['Which React hook stores component state?',['useEffect','useRef','useState','useMemo'],2],
 ['Which HTML element creates a link?',['<a>','<p>','<div>','<img>'],0],
 ['Which command creates a Git commit?',['git push','git clone','git status','git commit'],3],
 ['Which format is commonly used for API responses?',['PNG','JSON','MP3','CSS'],1]
];
function Quiz(){
 const [index,I]=useState(0),[answers,A]=useState([]),[choice,C]=useState(null);
 if(index===questions.length)return h('section',{className:'panel'},h('h2',null,'Quiz complete'),h('p',{className:'score'},answers.filter((a,i)=>a===questions[i][2]).length+' / '+questions.length),h('h3',null,'Answer review'),...questions.map(([q,opts,correct],i)=>h('div',{className:'demo-row',key:q},h('div',null,h('strong',null,q),h('p',{className:'muted'},'Correct answer: '+opts[correct])),h('span',null,answers[i]===correct?'✓ Correct':'Review'))),button('Try again',()=>{I(0);A([]);C(null)},'solid'));
 const [q,opts]=questions[index];
 return h('section',{className:'panel quiz-panel'},h('p',{className:'muted'},'Question '+(index+1)+' of '+questions.length),h('div',{className:'progress-track'},h('div',{style:{width:(index+1)/questions.length*100+'%'}})),h('h2',null,q),
 h('div',{className:'answers'},...opts.map((x,i)=>h('button',{key:x,className:choice===i?'active':'',onClick:()=>C(i),'aria-pressed':choice===i},String.fromCharCode(65+i)+'. '+x))),
 h('button',{className:'solid',disabled:choice===null,onClick:()=>{A([...answers,choice]);I(index+1);C(null)}},index===questions.length-1?'See results':'Next question'));
}
function App(){
 return h(React.Fragment,null,h('header',{className:'bar'},h('div',{className:'shell'},h('a',{className:'back',href:'./index.html#work'},'← Back to portfolio'),h('span',{className:'badge'},'Practice project'))),
 h('main',{className:'shell'},h('div',{className:'heading'},h('div',{className:'eyeline'},'Interactive project'),h('h1',null,names[id]||'Project not found')),
 id==='todo'?h(Todo):id==='expense'?h(Expense):id==='quiz'?h(Quiz):h('a',{href:'./index.html#work'},'Return to portfolio'),
 h('footer',{className:'footer'},'Task and expense data stays in this browser.')));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));


