document.querySelector("#myList li").remove();

document.getElementById("section4").remove();

const myList = document.getElementById("myList");
myList.removeChild(myList.lastElementChild);

document.getElementById("btnMsg")?.remove();

const itemB2 = document.querySelector("#myList li");
const replacedLi = document.createElement("li");
replacedLi.textContent = "Replaced Item";
itemB2.parentNode.replaceChild(replacedLi, itemB2);

const newH1 = document.createElement("h1");
newH1.textContent = "DOM Mastery in Progress";
document.getElementById("mainTitle").replaceWith(newH1);

const infoParas = document.querySelectorAll(".info");
infoParas.forEach((p) => {
  const newP = document.createElement("p");
  newP.textContent = "Replaced Info Paragraph";
  p.replaceWith(newP);
});

const section2Link = document.querySelector("#section2 a");
const section2Btn = document.createElement("button");
section2Btn.textContent = "Click Here";
section2Link.replaceWith(section2Btn);

const outputH2 = document.querySelector("#output h2");
const newH2 = document.createElement("h2");
newH2.textContent = "Replaced Output Heading";
document.getElementById("output").replaceChild(newH2, outputH2);