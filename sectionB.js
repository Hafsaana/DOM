document.getElementById("p1").textContent = "This text is updated ";

document.getElementById("section2").innerHTML = '<a href="#">New Dynamic Link</a>';

console.log(document.getElementById("myLink").getAttribute("href"));

document.getElementById("myLink").setAttribute("href", "https://example.com");

document.getElementById("section1").style.backgroundColor = "green";
document.getElementById("section3").style.color = "blue";

document.getElementById("section1").classList.add("highlight");

document.getElementById("section1").classList.remove("highlight");