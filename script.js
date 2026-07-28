let secretGift = Math.floor(Math.random()*8)
function startGame(){
document.getElementById("intro").style.display="none";
document.getElementById("game").style.display="block";
}
function checkGift(index){
    const gifts =document.querySelectorAll(".gift");
    if(index===secretGift){
        gifts[index].innerHTML="🙀";
        setTimeout(()=>{
            document.body.classList.add("disco"); //
            document.getElementById("game").style.display="none";
            document.getElementById("message").style.display="flex";
            confetti();
document.getElementById("giftsound").play();
document.getElementById("birthdaySong").play();
        },1000);
    }else{
        gifts[index].innerHTML="🙅‍♂️";
        setTimeout(()=>{
            gifts[index].innerHTML="🎁";
        },500);
    }
}
document.addEventListener("mousemove",(e)=> {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.style.left = e.pageX + "px";
    sparkle.style.top = e.pageY + "px";
    document.body.appendChild(sparkle);
    setTimeout(()=> {
        sparkle.remove();
    }, 800);
});
document.addEventListener("click",(e)=>{
    const flower=document.createElement("div");
    flower.innerHTML="🌸";
    flower.style.position="fixed";
    flower.style.left=e.clientX+"px"
    flower.style.top=e.clientY+"px";
    flower.style.fontSize="24px";
    flower.style.pointerEvents="none";

    document.body.appendChild(flower);
    flower.animate([
        {transform:"translateY(0) scale(1)",opacity:1},
        {transform:"translateY(-80px) rotate(180deg) scale(2)",opacity:0}
    ],{
        duration:1200
    });
    setTimeout(()=>{
        flower.remove();
    },1200);
});
document.addEventListener("pointerdown",(e)=> {
    //effect
});
