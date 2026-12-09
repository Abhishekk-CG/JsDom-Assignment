// 1.
let parag=document.getElementById("para");
let btn=document.getElementById("btn");
btn.addEventListener("click",function(){
    parag.innerHTML=`<p>This is the randomly generated text</p>`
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
let four=document.getElementById("four");
let paragraph=document.getElementById("paragraph");
count=0
four.addEventListener("keydown",function(e){
    console.log(four)
    count++
    paragraph.innerHTML=`Character count: ${count}`
    if(count>=40){
        paragraph.style.color="red";
    }
});

// 5.
let fifth=document.getElementById("fifth");
let fifthb=document.getElementById("fifthb");
let fifthp=document.getElementById("fifthp");
let name1=document.getElementById("name");
fifth.addEventListener("submit",function(e){
    console.log("Form submitted auccessfully")
    e.preventDefault();
    fifthp.innerHTML="Thank you user!"
    name1.value=""
})

// 6.
let sixth=document.getElementById("sixth");
document.addEventListener("keydown",function(e){
    if(e.key===" "){
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        sixth.style.backgroundColor=`rgb(${r},${g},${b})`
    }
});

// 7.
let add=document.getElementById("add");
let sub=document.getElementById("sub");
let reset=document.getElementById("reset");
let para=document.getElementById("counter");
counte=0
add.addEventListener("click",function(){
    counte++
    para.innerHTML=`counter: ${counte}`;
    if(counte>=1){
        para.style.color="green";
    };
});
sub.addEventListener("click",function(){
    counte--
    para.innerHTML=`counter: ${counte}`;
    if(counte<0){
        para.style.color="red";
    };
});
reset.addEventListener("click",function(){
    counte=0;
    para.innerHTML=`counter: ${counte}`;
    para.style.color="grey";
});

