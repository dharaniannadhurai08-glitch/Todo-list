function register(){

let user=document.getElementById("regUser").value;
let pass=document.getElementById("regPass").value;

localStorage.setItem("username",user);
localStorage.setItem("password",pass);

alert("Account Created!");

window.location="login.html";

}

function login(){

let user=document.getElementById("loginUser").value;
let pass=document.getElementById("loginPass").value;

let storedUser=localStorage.getItem("username");
let storedPass=localStorage.getItem("password");

if(user===storedUser && pass===storedPass){

window.location="index.html";

}
else{

alert("Invalid Login");

}

}

function logout(){

window.location="login.html";

}

function addDiet(){

let task=document.getElementById("dietTask").value;

if(task==="") return;

let li=document.createElement("li");
li.textContent=task;

document.getElementById("dietList").appendChild(li);

saveTasks();

}

function addExercise(){

let task=document.getElementById("exerciseTask").value;

if(task==="") return;

let li=document.createElement("li");
li.textContent=task;

document.getElementById("exerciseList").appendChild(li);

saveTasks();

}

function saveTasks(){

localStorage.setItem("dietTasks",
document.getElementById("dietList").innerHTML);

localStorage.setItem("exerciseTasks",
document.getElementById("exerciseList").innerHTML);

}

window.onload=function(){

if(document.getElementById("dietList")){

document.getElementById("dietList").innerHTML=
localStorage.getItem("dietTasks")||"";

}

if(document.getElementById("exerciseList")){

document.getElementById("exerciseList").innerHTML=
localStorage.getItem("exerciseTasks")||"";

}

}