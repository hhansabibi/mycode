// function append(value) {
//   document.getElementById("display").value += value;
// }

// function clearDisplay() {
//   document.getElementById("display").value = "";
// }

// function calculate() {
//   let result = document.getElementById("display").value;
//   document.getElementById("display").value = eval(result);
// }

// let btn = document.querySelector('div')
// btn.click

// btn.addEventListener('click', ()=>{
//   btn.style.backgroundColor="pink";

function ent(){
    alert("using general method of function");
}

let box=document.querySelector('div')
let btn= document.querySelector('button')
box.onclick= ()=>{
    alert("box clicked");
}

btn.removeEventListener('click', ent)