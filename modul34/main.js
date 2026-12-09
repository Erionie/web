// function printNames(){
//     document.write("john");
//     document.write("<br>");
//     setTimeout(function(){document.write("ana")},3000)
//     document.write("elsa");
// }
// printNames()


// var colors=["red","blue","green","yellow"]

// function changeBgColor(){
//     document.querySelector('body').style.background= colors[Math.floor(Math.random()*colors.length)]
// }


// var names=["omer","elsa","ana","eda"]

// function changeNames(){
//     document.querySelector('p').innerHTML=names[Math.floor(Math.random)*names.length]
// }

// setInterval(changeNames(),1000)
// setInterval(changeBgColor(),1000)

// var circle=document.getElementById("circle")
// function showCircle|(){
//     circle.style.display='block'
// }
// circle.oncilick=function(){
//     circle.style.displplay='none'
//     setTimeout(showCircle,1000)
// }

var circle=document.getElementById("circle")
var timeStart=new Date().getDate()
var time= document.getElementById("time")

function showCircle(){
    circle.style.display="block";
    circle.style.top=Math.random()*500+'px'
    circle.style.left=Math.random()*500+'px'
    circle.style.backgroundColor=randomColor()
    timeset=new Date().getDate()
}

showCircle()
circle.oncilick=function(){
    circle.style.display="none"
    setTimeout(showCircle,1000)
    var timeEnd=new Date().getTime()
    var time=(timeEnd-timeStart)/1000
    showTime.innerHTML=time+'s'
}
function randomColor(){
    var s='0123456789ABCDEF'
    var color="#"
    for(i=0;i<6,1++){
        colors=color+ s[Math.floor(Math.random()* 16)]

    }
    return color
}





