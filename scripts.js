// زر البداية

document
.querySelector(".start-btn")
.addEventListener("click",()=>{

alert("أهلاً بك في FitFuel 🚀");

});

// البطاقات

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("click",()=>{

cards.forEach(c=>{
c.classList.remove("active-card");
});

card.classList.add("active-card");

const title =
card.querySelector("h3").textContent;

alert("تم اختيار " + title);

});

});

// BMI

document
.querySelector(".calc-btn")
.addEventListener("click",()=>{

const weight =
parseFloat(
prompt("أدخل الوزن بالكيلوغرام")
);

const height =
parseFloat(
prompt("أدخل الطول بالمتر")
);

if(!weight || !height){

alert("أدخل قيم صحيحة");

return;

}

const bmi =
weight / (height * height);

alert(
"مؤشر كتلة الجسم BMI = "
+ bmi.toFixed(1)
);

});

// العداد

let count = 0;

const target = 10000;

const counter =
document.getElementById("counter");

const interval =
setInterval(()=>{

count += 100;

counter.textContent =
count.toLocaleString() + "+";

if(count >= target){

clearInterval(interval);

}

},20);

// الوضع الليلي

const themeBtn =
document.getElementById("themeBtn");

if(
localStorage.getItem("theme")
=== "dark"
){
document.body.classList.add("dark");
}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(
document.body.classList.contains("dark")
){

localStorage.setItem(
"theme",
"dark"
);

}else{

localStorage.setItem(
"theme",
"light"
);

}

});