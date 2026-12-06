if(sessionStorage.getItem("visited") == "yes"){
    document.getElementById("welcome").style.display="none";
}



function closeWelcome(){
    document.getElementById("welcome").style.display="none";
    sessionStorage.setItem("visited" , "yes");

}

function sayHello(){
    document.getElementById("welcome").style.display="flex";
}

function changeBackground(){
    document.body.style.backgroundColor="white";

}