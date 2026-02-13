const balloons = document.querySelectorAll('.balloon');
const reveals = document.querySelectorAll('.reveal');
const finalPage = document.getElementById('finalPage');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const loveMessage = document.getElementById('loveMessage');

let current = 0;

// floating elements generator
function createFloating(parent) {
  const icons = ['❤️','🌹','💌'];
  const elem = document.createElement('div');
  elem.className = 'floating';
  elem.innerHTML = icons[Math.floor(Math.random()*icons.length)];
  elem.style.left = Math.random()*90 + 'vw';
  elem.style.fontSize = (20 + Math.random()*20)+'px';
  elem.style.animationDuration = (4 + Math.random()*3)+'s';
  parent.appendChild(elem);
  setTimeout(()=>elem.remove(),7000);
}

let floatingInterval;
function startFloating(parent){
  floatingInterval = setInterval(()=>createFloating(parent), 300);
}
function stopFloating(){ clearInterval(floatingInterval); }

balloons.forEach((balloon, index)=>{
  balloon.addEventListener('click',()=>{
    if(index!==current) return;

    balloon.classList.add('pop');

    setTimeout(()=>{
      balloon.style.display='none';
      reveals[index].style.display='block';
      reveals[index].querySelector('.photo').src = balloon.dataset.img;

      // start floating hearts/roses for this reveal
      startFloating(reveals[index]);

      if(balloon.classList.contains('final')){
        setTimeout(()=>{
          reveals[index].style.display='none';
          stopFloating();
          finalPage.style.display='block';
          startFloating(finalPage);
        },1500);
      }

      current++;
    },400);
  });
});

// Yes / No logic
yesBtn.addEventListener('click',()=>{
  loveMessage.innerHTML = `
    Oyshe ❤️<br>
    You are my today, my tomorrow, and all the days after.<br>
    Thanks for making my everyday filled with love.<br>
    You are the best thing ever happened in my life.<br>
    I love you so much pakhi.<br><br>
    Happy Valentine’s Day sweetheart 🌹
  `;
  yesBtn.style.display='none';
  noBtn.style.display='none';
});

noBtn.addEventListener('click',()=>{
  loveMessage.innerHTML = "😢 Oh no! Maybe next time...";
  yesBtn.style.display='none';
  noBtn.style.display='none';
});