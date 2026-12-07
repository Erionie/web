function printNames(){
    document.write("john");
    document.write("<br>");
    setTimeout(function(){document.write("ana")},3000)
    document.write("elsa");
}
printNames()


var colors=["red","blue","green","yellow"]

function changeBgColor(){
    document.querySelector('body').style.background= colors[Math.floor(Math.random()*colors.length)]
}


var names=["omer","elsa","ana","eda"]

function changeNames(){
    document.querySelector('p').innerHTML=names[Math.floor(Math.random)*names.length]
}

setInterval(changeNames(),1000)
setInterval(changeBgColor(),1000)

var circle=document.getElementById("circle")
function showCircle|(){
    circle.style.display='block'
}
circle.oncilick=function(){
    circle.style.displplay='none'
    setTimeout(showCircle,1000)
}

