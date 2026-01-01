document.getElementById("mainTitle").textContent = "Welcome to the DOM Laboratory";

const infos = document.getElementsByClassName("info");
for (let info of infos) { info.style.color = "red"; }

const section1 = document.getElementById("section1");
const pTags = section1.getElementsByTagName("p");
for (let p of pTags) { p.style.backgroundColor = "lightblue"; }

document.querySelector("#section1 p").style.fontWeight = "bold";

const listItems = document.querySelectorAll("#myList li");
for (let li of listItems) { li.style.border = "1px solid black"; }

document.querySelector("#myLink").textContent = "Visit Google";

document.querySelector(".card").style.backgroundColor = "orange";

const secondInfo = document.querySelectorAll(".info")[1];
secondInfo.style.fontSize = "20px";

const divs = document.getElementsByTagName("div");
for (let div of divs) { div.classList.add("highlight"); }

document.querySelector("#output h2").textContent = "DOM Output Area";