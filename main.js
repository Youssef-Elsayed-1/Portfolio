const stars = document.querySelector("#stars");
const moon = document.querySelector("#moon");
const mountains3 = document.querySelector("#mountains3");
const mountains4 = document.querySelector("#mountains4");
const rivers = document.querySelector("#rivers");
const boat = document.querySelector("#boat");
const nouvil = document.querySelector(".nouvil");


window.onscroll = function(){

    let value = scrollY;
stars.style.left =value +"px"
moon.style.top =value * 4 +"px"
mountains3.style.top =value * 2 +"px"
mountains4.style.top =value * 1.5 +"px"
rivers.style.top =value  +"px"
boat.style.top =value  +"px"
boat.style.left =value * 3 +"px"
nouvil.style.fontSize =value  +"px"
if(scrollY >= 67){
    nouvil.style.fontSize =67  +"px"
    nouvil.style.position ="fixed"
if(scrollY >= 444){
    nouvil.style.display ="none"
}else{
        nouvil.style.display ="block"

}if(scrollY >= 100){
document.querySelector(".main").style.background = "linear-gradient(#728af7, #10001f)"

}else{
    document.querySelector(".main").style.background = "linear-gradient(#200016,#10001f)"

}
}

}