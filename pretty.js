// --- 이름: URL 파라미터 ?name=xxx ---
const params = new URLSearchParams(location.search);
const who = (params.get("name") || "강다원!!").trim();
document.getElementById("nameSpan").textContent = who || "강다원!!";

const btnArea = document.getElementById("btnArea");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const result = document.getElementById("result");
const hearts = document.getElementById("hearts");

let dodges = 0;

function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }

function moveNoButton() {
  const area = btnArea.getBoundingClientRect();
  const noR = noBtn.getBoundingClientRect();
  const yesR = yesBtn.getBoundingClientRect();

  const padding = 8;
  const maxX = area.width - noR.width - padding;
  const maxY = area.height - noR.height - padding;

  let x, y;
  for (let i = 0; i < 12; i++) {
    x = padding + Math.random() * maxX;
    y = padding + Math.random() * maxY;

    const noBox = {
      left: area.left + x,
      top: area.top + y,
      right: area.left + x + noR.width,
      bottom: area.top + y + noR.height
    };

    const overlap =
      !(noBox.right < yesR.left || noBox.left > yesR.right ||
        noBox.bottom < yesR.top || noBox.top > yesR.bottom);

    if (!overlap) break;
  }

  noBtn.style.left = `${x}px`;
  noBtn.style.top  = `${y}px`;
  noBtn.style.transform = "translate(0,0)";

  dodges++;

  // 도망갈수록 Yes 버튼이 점점 커짐
  const scale = clamp(1 + dodges * 0.08, 1, 1.9);
  yesBtn.style.transform = `scale(${scale})`;
  yesBtn.style.minWidth = `${120 + dodges * 10}px`;
  yesBtn.style.fontSize = `${18 + dodges * 1}px`;
}

// 데스크탑: 마우스 닿는 순간 도망
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("mouseover", moveNoButton);

// 모바일: 터치하려는 순간 도망
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });

// 키보드 포커스도 도망
noBtn.addEventListener("focus", moveNoButton);

// Yes 클릭 시 축하
yesBtn.addEventListener("click", () => {
  result.classList.add("show");
  hearts.classList.add("show");
  spawnHearts(18);

  noBtn.disabled = true;
  yesBtn.disabled = true;
  noBtn.style.opacity = .6;
  yesBtn.style.opacity = .9;
  noBtn.style.cursor = "default";
  yesBtn.style.cursor = "default";
});

function spawnHearts(n){
  const card = document.getElementById("card").getBoundingClientRect();
  hearts.innerHTML = "";
  for(let i=0;i<n;i++){
    const el = document.createElement("div");
    el.className = "heart";
    el.textContent = Math.random() > 0.4 ? "💖" : "💘";
    el.style.left = `${Math.random() * (card.width - 20)}px`;
    el.style.top  = `${card.height - 40 + Math.random()*10}px`;
    el.style.animationDelay = `${Math.random() * 0.3}s`;
    hearts.appendChild(el);
  }
  setTimeout(()=>{ hearts.classList.remove("show"); }, 1500);
}

// 반응형: 초기 로드시 No 버튼 위치를 px로 고정
window.addEventListener("load", () => {
  const area = btnArea.getBoundingClientRect();
  const noR = noBtn.getBoundingClientRect();
  noBtn.style.left = `${area.width * 0.62}px`;
  noBtn.style.top  = `${(area.height - noR.height) / 2}px`;
  noBtn.style.transform = "translate(0,0)";
});
