import {drawThreeCards} from './draw.js';
const themes=[
 ['quick',['自由探索','Open reflection'],['给最近在意的一件事留一点思考空间。','Take a moment to think about something that’s been on your mind.'],['这件事','the situation']],
 ['study',['学业','Study'],['学习计划、考试、申请和成长。','Study plans, exams, applications, and learning.'],['学习或申请','your studies or applications']],
 ['career',['事业','Career'],['工作节奏、合作和下一步方向。','Work, collaboration, and what comes next.'],['工作','your work']],
 ['love',['情感','Relationships'],['关系、感受和沟通。','Relationships, feelings, and communication.'],['这段关系','the relationship']],
 ['choice',['选择建议','Decisions'],['比较选项，梳理你真正在意的事。','Compare your options and clarify what matters to you.'],['这个选择','the decision']]
];
const englishTags=[
 ['beginnings,freedom,adventure','impulsiveness,avoidance,inexperience'],
 ['action,resources,expression','hesitation,misused resources,wishful thinking'],
 ['intuition,observation,mystery','hesitation,misjudgment,concealment'],
 ['nurture,growth,abundance','dependence,stagnation,overextension'],
 ['order,responsibility,stability','stubbornness,control,rigidity'],
 ['tradition,learning,guidance','constraints,doubt,not fitting in'],
 ['connection,choice,attraction','hesitation,imbalance,conflicting values'],
 ['momentum,willpower,victory','loss of control,procrastination,lack of direction'],
 ['patience,courage,gentle restraint','self-doubt,suppression,impatience'],
 ['solitude,reflection,seeking answers','isolation,avoidance,withdrawal'],
 ['change,turning points,cycles','stagnation,repetition,uncertainty'],
 ['fairness,judgment,accountability','bias,imbalance,avoiding responsibility'],
 ['a pause,a new perspective,waiting','procrastination,resistance,waiting without purpose'],
 ['endings,transformation,letting go','resistance to change,delaying closure,stagnation'],
 ['balance,harmony,patience','imbalance,impatience,excess'],
 ['fixation,temptation,constraints','loosening ties,awakening,breaking dependence'],
 ['sudden change,disruption,upheaval','avoiding conflict,delaying confrontation,inner turmoil'],
 ['hope,healing,trust','disappointment,low confidence,feeling lost'],
 ['uncertainty,the subconscious,ambiguity','clarity,resolving misunderstandings,easing fear'],
 ['clarity,success,joy','delay,overoptimism,temporary discouragement'],
 ['awakening,review,a call to act','avoiding reflection,self-doubt,indecision'],
 ['completion,integration,fulfillment','unfinished work,loose ends,a missing step']
];
const copy={
 steps:[['选择主题','Choose a theme'],['抽取三张','Draw three cards'],['查看结果','Explore the result']],
 homeTitle:['三张牌，三个提问。','Three cards, three questions.'],
 homeText:['从现状、阻碍和下一步三个角度，重新看一件你在意的事。你的问题不必输入。','Look at something you care about from three angles: the situation, what’s in the way, and what you might try next. There’s no need to type your question.'],
 quick:['快速抽三张','Quick draw'], choose:['选择主题','Choose a theme'], switchTheme:['换个主题','Change theme'],
 themeTitle:['你想从哪件事开始？','What’s on your mind?'],themeText:['选一个跟此刻有关的主题。','Pick a theme that feels relevant right now.'],
 goHome:['返回首页','Back to home'],draw:['抽取三张牌','Draw three cards'],
 drawHint:['准备好后，随机抽取三张不重复的牌。','When you’re ready, draw three different cards at random.'],
 result:['三张牌','Three cards'],resultText:['牌面是随机的。下面的问题只用来开启思考，答案由你自己决定。','The cards are random. The prompts are for reflection; what you take from them is up to you.'],
 drawAgain:['同主题再抽一次','Draw again with this theme'],
 missingTitle:['暂时无法抽牌','Couldn’t draw cards'],missingText:['请返回重试。','Go back and try again.'],
 positions:[['现状','Situation'],['阻碍','Obstacle'],['建议','Next step']],
 badge:['交互作品 DEMO','INTERACTIVE DEMO'],
 brand:['此刻星语','Three Questions'],homeLabel:['此刻星语，返回首页','Three Questions, return to home'],
 disclaimer:['仅供娱乐与自我反思，不预测未来，不提供决策建议。','For entertainment and self-reflection only. This demo doesn’t predict the future or make decisions for you.'],
 privacy:['无需登录，不收集个人信息。','No sign-in. No personal information collected.'],
 creator:['制作人：范炜','Created by Wei Fan'],
 creatorEmail:['给制作人发邮件','Email the creator']
};
const languageBar=document.querySelector('#language');
const preferred=new URLSearchParams(location.search).get('lang');
let lang=preferred==='en'||preferred==='zh'?preferred:(navigator.language.toLowerCase().startsWith('zh')?'zh':'en');
let view='home', selected=themes[0], hand=[];
const marks=['☉','◐','☽'];
const main=document.querySelector('#main');
const t=pair=>pair[lang==='en'?1:0];
function node(tag,str='',cls=''){const el=document.createElement(tag);if(str)el.textContent=str;if(cls)el.className=cls;return el;}
function button(label,action,cls='primary'){const el=node('button',label,cls);el.type='button';el.addEventListener('click',action);return el;}
function intro(title,desc,step){
 const head=node('section','','intro');const list=node('ol','','steps');
 copy.steps.forEach((pair,i)=>{const el=node('li',t(pair),i===step?'current':'');if(i===step)el.setAttribute('aria-current','step');list.append(el);});
 head.append(list,node('h1',title),node('p',desc));return head;
}
function present(...els){main.replaceChildren(...els);}
function nav(next,theme=selected){view=next;selected=theme;render();main.focus({preventScroll:true});window.scrollTo(0,0);}
function deckArt(){
 const row=node('div','','deck');row.setAttribute('aria-hidden','true');
 marks.forEach((m,i)=>{const a=node('div','','back');a.append(node('span',String(i+1).padStart(2,'0'),'folio'),node('span',m,'orb'));row.append(a);});return row;
}
function row(...els){const el=node('div','','actions');el.append(...els);return el;}
function showHome(){
 present(intro(t(copy.homeTitle),t(copy.homeText),0),deckArt(),row(button(t(copy.quick),()=>nav('draw',themes[0])),button(t(copy.choose),()=>nav('choose'),'secondary')));
}
function showChoose(){
 const grid=node('div','','themegrid');
 themes.slice(1).forEach(theme=>{const b=button('',()=>nav('draw',theme),'theme');b.append(node('strong',t(theme[1])),node('span',t(theme[2])));grid.append(b);});
 present(intro(t(copy.themeTitle),t(copy.themeText),0),grid,row(button(t(copy.goHome),()=>nav('home'),'secondary')));
}
function showDraw(theme){
 present(intro(t(theme[1]),t(theme[2])+' '+t(copy.drawHint),1),deckArt(),
 row(button(t(copy.draw),()=>{hand=drawThreeCards(theme[0]);nav('result',theme);}),button(t(copy.switchTheme),()=>nav('choose'),'secondary')));
}
function reflect(theme,i,word){
 const area=t(theme[3]);
 if(lang==='en')return [
  'Thinking about “'+word+'”, what have you actually observed about '+area+'?',
  'Does “'+word+'” help you separate what’s holding you back from what you’re worried about?',
  'Taking “'+word+'” as a starting point, what small step could you try today without making a big decision?'
 ][i];
 return [
  '想到「'+word+'」，你在'+area+'里已经观察到哪些事实？',
  '「'+word+'」能否帮你区分实际遇到的限制，以及你对它的担心？',
  '从「'+word+'」出发，有没有一个不需要马上做重大决定、今天就能试的小步骤？'
 ][i];
}
function showResult(theme,cards){
 if(cards.length!==3){present(intro(t(copy.missingTitle),t(copy.missingText),1),row(button(t(copy.drawAgain),()=>nav('draw',theme))));return;}
 const grid=node('section','','result-grid');grid.setAttribute('aria-label',lang==='en'?'Draw result':'抽取结果');
 cards.forEach((c,i)=>{
  const article=node('article','','result');article.dataset.cardId=c.id;article.dataset.orientation=c.orientation;
  const face=node('div','','face');
  const first=lang==='en'?c.nameEn:c.nameCn;const second=lang==='en'?c.nameCn:c.nameEn;
  const name=node('h2',first);const other=node('p',second,'english');other.lang=lang==='en'?'zh-CN':'en';
  const orb=node('span',marks[i],'orb');orb.setAttribute('aria-hidden','true');
  const upright=c.orientation==='upright';
  face.append(node('p',t(copy.positions[i]),'position'),orb,name,other,node('p',lang==='en'?(upright?'Upright':'Reversed'):c.orientationText,'orientation'));
  const words=lang==='en'?englishTags[c.number][upright?0:1].split(','):(upright?c.uprightKeywords:c.reversedKeywords);
  article.append(face,node('p',words.slice(0,3).join(' · '),'words'),node('p',reflect(theme,i,words[0]),'prompt'));grid.append(article);
 });
 present(intro(t(theme[1])+' · '+t(copy.result),t(copy.resultText),2),grid,
 row(button(t(copy.drawAgain),()=>nav('draw',theme)),button(t(copy.switchTheme),()=>nav('choose'),'secondary'),button(t(copy.goHome),()=>nav('home'),'linkbtn')));
}
function render(){
 document.documentElement.lang=lang==='en'?'en':'zh-CN';
 document.title=lang==='en'?'Three Questions | Three-Card Interactive Demo':'此刻星语 | 三张牌互动 Demo';
 document.querySelector('#badge').textContent=t(copy.badge);
 document.querySelector('#disclaimer').textContent=t(copy.disclaimer);
 document.querySelector('#privacy').textContent=t(copy.privacy);
 document.querySelector('#creator').textContent=t(copy.creator);
 const contact=document.querySelector('#creator-email');
 contact.setAttribute('aria-label',t(copy.creatorEmail));
 contact.title=t(copy.creatorEmail);
 const brand=document.querySelector('#home');
 const glyph=node('span','☾','sigil');glyph.setAttribute('aria-hidden','true');
 brand.replaceChildren(glyph,document.createTextNode(t(copy.brand)));brand.setAttribute('aria-label',t(copy.homeLabel));
 languageBar.querySelectorAll('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.lang===lang)));
 if(view==='result')showResult(selected,hand);
 else if(view==='draw')showDraw(selected);
 else if(view==='choose')showChoose();
 else showHome();
}
languageBar.querySelectorAll('[data-lang]').forEach(x=>x.addEventListener('click',()=>{
 if(lang===x.dataset.lang)return;
 lang=x.dataset.lang;
 const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
 render();
}));
document.querySelector('#home').addEventListener('click',()=>nav('home'));
render();
