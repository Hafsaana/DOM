const newP = document.createElement("p");
newP.textContent = "New Paragraph Created!";
document.getElementById("output").appendChild(newP);

const newLi = document.createElement("li");
newLi.textContent = "yool";
document.getElementById("myList").appendChild(newLi);


const newDiv = document.createElement("div");
newDiv.classList.add("card");
newDiv.textContent = "Dynamically Added Box";
document.body.appendChild(newDiv);

const itemX = document.createElement("li");
itemX.textContent = "home";
const itemB = document.querySelector("#myList li:nth-child(2)");


document.getElementById("myList").insertBefore(itemX, itemB);

const newP2 = document.createElement("p");
newP2.textContent = "New Paragraph Before First";
section1.insertBefore(newP2, section1.firstElementChild);

const btn = document.createElement("button");
btn.textContent = "Alert";
btn.addEventListener("click", () => alert("Hello!"));
document.getElementById("section4").appendChild(btn);

document.getElementById("output").innerHTML += "<h2>Extra Output</h2>";

const p1Copy = document.getElementById("p1").cloneNode(true);
document.getElementById("section3").appendChild(p1Copy);