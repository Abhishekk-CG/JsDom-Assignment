// 1.
let para=document.getElementById("para");
let btn=document.getElementById("btn");
btn.addEventListener("click",function(){
    para.innerHTML=`<p>This is the randomly generated text</p>`
});

// 2.
let two=document.getElementById("two");
let twob=document.getElementById("twob");
twob.addEventListener("click",function(){
    two.style.color="red";
    two.style.fontSize="30px";
    two.style.backgroundColor="black";
    two.innerHTML="This is changed by js."
});

// 3.
let three=document.getElementById("three");
let threep=document.getElementById("threep");
let threeb=document.getElementById("threeb");
threeb.addEventListener("click",function(){
    threep.innerHTML="This is changed by js";
    three.style.backgroundColor="red";
});

// 4.
