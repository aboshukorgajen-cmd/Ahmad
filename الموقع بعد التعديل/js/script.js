function changeBackground(){document.body.style.backgroundColor='#e8f6ff';}
function sendMessage(){alert('تم إرسال رسالتك بنجاح!');}
function toggleDarkMode(){
document.body.classList.toggle("dark-mode");
}
//
let fontSize = 20;
let minSize = 16;
let maxSize = 24;

function increaseFont(){
if(fontSize < maxSize){
fontSize += 2;
document.body.style.fontSize = fontSize + "px";
}
}

function decreaseFont(){
if(fontSize > minSize){
fontSize -= 2;
document.body.style.fontSize = fontSize + "px";
}
}

//
function readingMode(){
document.body.classList.toggle("reading-mode");
}