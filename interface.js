const $=id=>document.getElementById(id);
const roles={H:'You',A:'Agent 1',B:'Agent 2'};
let order=[...study.ranks.H], item=order[0], attachment=null;
const revealed=new Set(), chat=[];
function el(tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;}
function button(label,action){const b=el('button',label);b.onclick=action;return b;}
function agentOrder(role){
 const scores=study.names.map((_,i)=>study.facts.filter(f=>f.item===i&&(f.role===role||revealed.has(f.id))).reduce((n,f)=>n+(f.type==='Benefit'?1:f.type==='Limitation'?-1:0),0));
 const previous=study.ranks[role];
 return [...previous].sort((a,b)=>scores[b]-scores[a]);
}
function draw(){
 const rank=$('rank');rank.replaceChildren();
 order.forEach((n,i)=>{const row=el('div');row.append(el('b',String(i+1)+'. '),button(study.names[n],()=>{item=n;draw();}));
 for(const [d,label] of [[-1,'↑'],[1,'↓']]){const b=button(label,()=>{[order[i],order[i+d]]=[order[i+d],order[i]];draw();});b.disabled=!order.includes(order[i+d]);b.setAttribute('aria-label','Move '+study.names[n]+(d<0?' up':' down'));row.append(b);}rank.append(row);});
 $('detail').textContent=study.names[item]+' · My information';$('topic').textContent='Discussing: '+study.names[item];
 $('private').replaceChildren();
 for(const f of study.facts.filter(f=>f.role==='H'&&f.item===item)){$('private').append(el('p',f.type+' · '+f.text),button('Add to message',()=>{attachment=f;$('draft').value=f.text;$('draft').focus();}));}
 $('messages').replaceChildren(...chat.map(m=>el('p',roles[m.role]+': '+m.text)));
 $('messages').scrollTop=$('messages').scrollHeight;
 const t=el('table');t.className='sharedtable';const h=t.insertRow();for(const v of ['Item',...Object.values(roles)])h.append(el('th',v));
 study.names.forEach((name,i)=>{const r=t.insertRow();for(const v of [name,order.indexOf(i)+1,agentOrder('A').indexOf(i)+1,agentOrder('B').indexOf(i)+1])r.insertCell().textContent=v;});
 $('comparison').replaceChildren(t);const facts=study.facts.filter(f=>revealed.has(f.id)&&f.item===item);
 $('publicFacts').replaceChildren(el('b',study.names[item]),...facts.map(f=>el('p',roles[f.role]+' · '+f.type+': '+f.text+' ('+f.factors.join(' → ')+')')));
 if(!facts.length)$('publicFacts').append(el('p','No information has been shared about this item yet.'));
}
$('mode').onchange=()=>{$('shared').hidden=$('mode').selectedIndex===1;};
$('send').onclick=()=>{const text=$('draft').value.trim();if(!text)return;
 chat.push({role:'H',text});if(attachment&&text.includes(attachment.text))revealed.add(attachment.id);attachment=null;$('draft').value='';
 for(const role of ['A','B']){const f=study.facts.find(f=>f.role===role&&f.item===item&&!revealed.has(f.id));
 if(f){revealed.add(f.id);chat.push({role,text:f.text});}else chat.push({role,text:'I currently rank '+study.names[item]+' #'+(agentOrder(role).indexOf(item)+1)+'.'});}
 for(const role of ['A','B'])study.ranks[role]=agentOrder(role);draw();};
$('draft').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('send').click();}};
$('submit').onclick=()=>{const d=$('done');d.hidden=false;$('workspace').hidden=true;$('workspace').style.display='none';const list=el('ol');order.forEach(i=>list.append(el('li',study.names[i])));
 d.replaceChildren(el('h2','Review your final ranking'),list,button('Back to discussion',()=>{d.hidden=true;$('workspace').hidden=false;$('workspace').style.display='';}),button('Submit ranking',()=>{d.replaceChildren(el('h2','Ranking submitted'),el('p','This demo does not save your responses.'),button('Start again',()=>location.reload()));}));};
draw();
