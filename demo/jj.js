const button = document.getElementById("nut-bam");
const paragraph = document.getElementById("doan-van");
const container = document.getElementById("container");
const body = document.body;

button.addEventListener("click", hamGiDo);

function hamGiDo() {
  paragraph.textContent = "Nội dung đã được thay đổi!";
  paragraph.style.color = "red";
  body.style.backgroundColor = "lightblue";
}
function ham(){
    const newNode = document.createElement("p");
    newNode.textContent = "Ban da nhap vao nut bam";
    newNode.style.color = "green";
    container.appendChild(newNode);
}