let cursorSize = 20;

document.addEventListener("click", () => {

  cursorSize += 5;

  document.body.style.cursor =
    `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="${cursorSize}" height="${cursorSize}"><text y="20" font-size="20">😡</text></svg>') 16 0, auto`;

});

// CAPTCHA
const captcha =
  Math.random().toString(36).substring(2,8);

const captchaText =
  document.getElementById("captchaText");

captchaText.innerText =
  "CAPTCHA: " + captcha;

// PASSWORD OUT LOUD
const passwordInput =
  document.getElementById("password");

passwordInput.addEventListener("input", () => {

  const text = passwordInput.value;

  const speech =
    new SpeechSynthesisUtterance(text);

  speech.volume = 1;

  window.speechSynthesis.speak(speech);

});

// COOKIE MAFIA
function rejectCookies(){

  for(let i=0; i<5; i++){

    const popup =
      document.createElement("div");

    popup.className = "fake-popup";

    popup.style.top =
      Math.random()*500 + "px";

    popup.style.left =
      Math.random()*800 + "px";

    popup.innerHTML =
      "Are you sure?<br>You hurt our feelings.";

    document.body.appendChild(popup);

  }

}

function acceptCookies(){

  document.getElementById("cookieBox")
    .style.display = "none";

}

// MOVING LOGIN BUTTON
const loginBtn =
  document.getElementById("loginBtn");

loginBtn.addEventListener("mouseover", () => {

  loginBtn.style.marginLeft =
    Math.random()*200 + "px";

});

// LOGIN BOSS FIGHT
loginBtn.addEventListener("click", () => {

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  const captchaInput =
    document.getElementById("captchaInput").value;

  if(username === ""){
    alert("Citizen name required.");
    return;
  }

  if(password.length < 4){
    alert("Weak password. Add ancient symbols.");
    return;
  }

  if(captchaInput !== captcha){

    alert("Wrong captcha. Generate another captcha");

    location.reload();
    return;
  }

  document.querySelector(".container")
    .style.display = "none";

  document.getElementById("bossFight")
    .classList.remove("hidden");

});

// BOSS HEALTH
let health = 100;

function attackBoss(){

  health -= 20;

  document.getElementById("bossHealth")
    .style.width = health + "%";

  alert("You attacked the Government Dragon");

  if(health <= 0){

    alert("Boss defeated. Login approved.");

    window.location.href = "dashboard.html";
  }

}

// TSUNAMI
setInterval(() => {

  const wave =
    document.getElementById("tsunami");

  wave.classList.add("show-tsunami");

  setTimeout(() => {

    wave.classList.remove("show-tsunami");

  }, 3000);

}, 10000);