const canvas=document.getElementById('designCanvas'),ctx=canvas.getContext('2d');
let objects=[],selected=-1,dragging=false,resizing=false,dragOffset={x:0,y:0},history=[],future=[];
const $=id=>document.getElementById(id);
function snapshot(){history.push(JSON.stringify(objects));if(history.length>60)history.shift();future=[]}
function restore(){if(!history.length)return;future.push(JSON.stringify(objects));objects=JSON.parse(history.pop());selected=-1;draw();updateUI()}
function redo(){if(!future.length)return;history.push(JSON.stringify(objects));objects=JSON.parse(future.pop());selected=-1;draw();updateUI()}
function scale(){const wrap=document.querySelector('.canvas-wrap');const maxW=Math.max(200,wrap.clientWidth-48),maxH=Math.max(200,wrap.clientHeight-48);const s=Math.min(maxW/canvas.width,maxH/canvas.height,1);canvas.style.width=(canvas.width*s)+'px';canvas.style.height=(canvas.height*s)+'px'}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);objects.forEach((o,i)=>{ctx.save();ctx.globalAlpha=o.opacity??1;if(o.type==='text'){ctx.fillStyle=o.color;ctx.font=`${o.weight||600} ${o.fontSize||64}px ${o.font||'Arial'}`;ctx.textBaseline='top';const lines=String(o.text).split('\\n');lines.forEach((line,n)=>ctx.fillText(line,o.x,o.y+n*(o.fontSize||64)*1.2))}else if(o.type==='rect'){ctx.fillStyle=o.color;ctx.fillRect(o.x,o.y,o.w,o.h)}else if(o.type==='circle'){ctx.fillStyle=o.color;ctx.beginPath();ctx.ellipse(o.x+o.w/2,o.y+o.h/2,o.w/2,o.h/2,0,0,Math.PI*2);ctx.fill()}else if(o.type==='image'&&o.image){ctx.drawImage(o.image,o.x,o.y,o.w,o.h)}ctx.restore();if(i===selected){ctx.save();ctx.strokeStyle='#00aeca';ctx.lineWidth=Math.max(2,canvas.width/700);ctx.setLineDash([8,5]);ctx.strokeRect(o.x-3,o.y-3,o.w+6,o.h+6);ctx.setLineDash([]);ctx.fillStyle='#00aeca';ctx.fillRect(o.x+o.w-8,o.y+o.h-8,16,16);ctx.restore()}});updateLayers();scale()}
function add(o){snapshot();objects.push(o);selected=objects.length-1;draw();updateUI()}
function pointer(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
function hit(p,o){return p.x>=o.x&&p.x<=o.x+o.w&&p.y>=o.y&&p.y<=o.y+o.h}
canvas.addEventListener('pointerdown',e=>{const p=pointer(e);selected=-1;for(let i=objects.length-1;i>=0;i--){if(hit(p,objects[i])){selected=i;const o=objects[i];resizing=p.x>o.x+o.w-20&&p.y>o.y+o.h-20;dragging=!resizing;dragOffset={x:p.x-o.x,y:p.y-o.y};break}}draw();updateUI();canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(selected<0||(!dragging&&!resizing))return;const p=pointer(e),o=objects[selected];if(resizing){o.w=Math.max(20,p.x-o.x);o.h=Math.max(20,p.y-o.y)}else{o.x=p.x-dragOffset.x;o.y=p.y-dragOffset.y}draw()});
canvas.addEventListener('pointerup',()=>{if(dragging||resizing)snapshot();dragging=false;resizing=false});
$('addHeading').onclick=()=>add({type:'text',text:'Your headline',x:100,y:130,w:650,h:100,color:'#101820',fontSize:76,weight:800,opacity:1});
$('addBody').onclick=()=>add({type:'text',text:'Add your message here',x:110,y:260,w:650,h:60,color:'#46515c',fontSize:36,weight:400,opacity:1});
$('addRect').onclick=()=>add({type:'rect',x:130,y:130,w:360,h:220,color:'#00c8f0',opacity:1});
$('addCircle').onclick=()=>add({type:'circle',x:180,y:180,w:230,h:230,color:'#00c8f0',opacity:1});
$('imageUpload').onchange=e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const ratio=Math.min(500/img.width,500/img.height,1);add({type:'image',image:img,src:reader.result,x:100,y:100,w:img.width*ratio,h:img.height*ratio,opacity:1,color:'#ffffff'})};img.src=reader.result};reader.readAsDataURL(f);e.target.value=''};
function updateUI(){const o=objects[selected];$('emptyProps').classList.toggle('hidden',!!o);$('objectProps').classList.toggle('hidden',!o);if(o){$('objectText').value=o.text||'';$('objectColor').value=o.color||'#00c8f0';$('fontSize').value=o.fontSize||64;$('objectOpacity').value=o.opacity??1}}
$('objectText').oninput=e=>{const o=objects[selected];if(o&&o.type==='text'){o.text=e.target.value;draw()}};
$('objectColor').oninput=e=>{const o=objects[selected];if(o){o.color=e.target.value;draw()}};
$('fontSize').oninput=e=>{const o=objects[selected];if(o&&o.type==='text'){o.fontSize=+e.target.value;draw()}};
$('objectOpacity').oninput=e=>{const o=objects[selected];if(o){o.opacity=+e.target.value;draw()}};
$('deleteObject').onclick=()=>{if(selected<0)return;snapshot();objects.splice(selected,1);selected=-1;draw();updateUI()};
function updateLayers(){$('layers').innerHTML='';if(!objects.length){$('layers').innerHTML='<span class="hint">No objects yet</span>';return}objects.slice().reverse().forEach((o,j)=>{const i=objects.length-1-j,el=document.createElement('button');el.className='layer';el.textContent=(i===selected?'● ':'')+(o.type==='text'?o.text:o.type.toUpperCase());el.onclick=()=>{selected=i;draw();updateUI()};$('layers').appendChild(el)})}
$('undoBtn').onclick=restore;$('redoBtn').onclick=redo;
$('applySize').onclick=()=>{const w=Math.max(100,Math.min(3000,+$('canvasWidth').value||1080)),h=Math.max(100,Math.min(3000,+$('canvasHeight').value||1080));canvas.width=w;canvas.height=h;$('canvasInfo').textContent=`${w} × ${h} px`;draw()};
document.querySelectorAll('.preset').forEach(b=>b.onclick=()=>{$('canvasWidth').value=b.dataset.w;$('canvasHeight').value=b.dataset.h;$('applySize').click()});
document.querySelectorAll('.tool').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.remove('active'));b.classList.add('active');['design','text','elements','uploads'].forEach(p=>$(p+'Panel').classList.toggle('hidden',p!==b.dataset.panel))});
function serialize(){return objects.map(o=>{const c={...o};delete c.image;return c})}
$('saveBtn').onclick=async()=>{const name=$('projectName').value.trim()||'Untitled Design';try{const r=await fetch('/api/projects',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,objects:serialize(),width:canvas.width,height:canvas.height})});if(!r.ok)throw Error();$('status').textContent='Saved successfully';}catch(e){$('status').textContent='Save failed — check the Python server'}};
$('exportBtn').onclick=()=>{const a=document.createElement('a');a.download=($('projectName').value||'koda-design')+'.png';a.href=canvas.toDataURL('image/png');a.click()};
document.addEventListener('keydown',e=>{if((e.key==='Delete'||e.key==='Backspace')&&selected>=0&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA')$('deleteObject').click();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();restore()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){e.preventDefault();redo()}});
window.addEventListener('resize',scale);draw();updateUI();
