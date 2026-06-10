
const message=`I love you. A lot.

Not in a complicated way, just in that simple "my day is better when you're in it" kind of way.

You don't need to do anything special for it either.

You already are. ❤️

Love,
Cristina`;

for(let i=0;i<25;i++){
    const petal=document.createElement('div');
    petal.className='petal';
    petal.innerHTML='🌸';
    petal.style.left=Math.random()*100+'vw';
    petal.style.top=Math.random()*100+'vh';
    document.getElementById('petals').appendChild(petal);
}

document.addEventListener('mousemove',(e)=>{
    document.querySelectorAll('.petal').forEach(petal=>{
        const x=(e.clientX/window.innerWidth-0.5)*15;
        const y=(e.clientY/window.innerHeight-0.5)*15;
        petal.style.transform=`translate(${x}px,${y}px)`;
    });
});

function switchScene(a,b){
document.getElementById(a).classList.remove('active');
document.getElementById(b).classList.add('active');
}

function showLetter(){
switchScene('scene1','scene2');
let i=0;
const t=document.getElementById('letter-text');

const typing=setInterval(()=>{
t.innerHTML+=message.charAt(i);
i++;
if(i>=message.length){
clearInterval(typing);
document.getElementById('finishBtn').style.display='inline-block';
}
},40);
}

function frogEscape(){
switchScene('scene2','scene3');

let count=0;
const fp=setInterval(()=>{
const h=document.createElement('div');
h.className='heartprint';
h.innerHTML='❤️';
h.style.left=(10+count*10)+'%';
h.style.bottom='20%';
document.getElementById('footprints').appendChild(h);
count++;
if(count>8) clearInterval(fp);
},500);

setTimeout(()=>{
switchScene('scene3','scene4');

setTimeout(()=>{
document.getElementById('finalMessage').innerHTML=
'This is how I feel without you.';
},3000);

setTimeout(()=>{
document.getElementById('finalMessage').innerHTML+=
'<br><br>Please don\'t hop away too far. 🐸❤️';
},6000);

setTimeout(()=>{
switchScene('scene4','scene5');
},10000);

},6500);
}

function hug(){
alert('Virtual hug delivered successfully 🤗');
}
