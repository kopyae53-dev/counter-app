let count=0;
const countDisplay = document.getElementById("countDisplay");
const message = document.getElementById("message");
const increseBtn = document.getElementById("increseBtn");
const resetBtn = document.getElementById("resetBtn");
const deceraseBtn = document.getElementById("deceraseBtn");
function uptadeUI() {
    countDisplay.textContent = count ;
    if (count > 0) {
      message.textContent = "increse";
    } else if (count < 0){
        message.textContent = "derease";
    } else {
        message.textContent = " normal"
    }
    if (count > 10){
        message.style.color = "red";
    }else {
        message.style.color = "black";
    }
}
increseBtn.addEventListener("click", ()=>{
    count += 1;
    uptadeUI();
});
resetBtn.addEventListener("click", ()=>{
    count =0;
    uptadeUI();
});
deceraseBtn.addEventListener("click", ()=>{
    count -= 1;
    uptadeUI();
});