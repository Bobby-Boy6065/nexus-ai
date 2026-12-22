const form=document.getElementById('chatForm');
const promptBox=document.getElementById('prompt');
const messages=document.getElementById('messages');
const welcome=document.getElementById('welcome');
const send=document.getElementById('send');
const history=[];
function addMessage(role,text){
  welcome.style.display='none';
  const row=document.createElement('div');row.className='message '+role;
  const avatar=document.createElement('div');avatar.className='avatar';avatar.textContent=role==='user'?'You':'✦';
  const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;
  row.append(avatar,bubble);messages.append(row);row.scrollIntoView({behavior:'smooth',block:'end'});return bubble;
}
async function sendMessage(text){
  text=text.trim();if(!text||send.disabled)return;
  addMessage('user',text);history.push({role:'user',content:text});
  promptBox.value='';promptBox.style.height='auto';send.disabled=true;
  const waiting=addMessage('assistant','Thinking');waiting.classList.add('typing');
  try{
    const response=await fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history})});
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||'The AI service returned an error.');
    waiting.classList.remove('typing');waiting.textContent=data.reply||'I could not generate a response.';
    history.push({role:'assistant',content:data.reply||''});
  }catch(error){
    waiting.classList.remove('typing');waiting.textContent='Connection error: '+error.message+' Check that your Netlify function is deployed and GROQ_API_KEY is set.';
    history.pop();
  }finally{send.disabled=false;promptBox.focus();}
}
form.addEventListener('submit',e=>{e.preventDefault();sendMessage(promptBox.value)});
promptBox.addEventListener('input',()=>{promptBox.style.height='auto';promptBox.style.height=Math.min(promptBox.scrollHeight,180)+'px'});
promptBox.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
document.querySelectorAll('.suggestion').forEach(b=>b.addEventListener('click',()=>sendMessage(b.dataset.prompt)));
document.getElementById('newChat').addEventListener('click',()=>{history.length=0;messages.innerHTML='';welcome.style.display='block';promptBox.focus()});
document.getElementById('mobileMenu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));