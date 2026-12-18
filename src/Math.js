//document.write(Math.ceil(0.67)+"<br>")
//document.write(Math.floor(0.67)+"<br>")
//document.write(Math.round(8.50)+"<br>")
//document.write(Math.max(2,45,33,78,62,98)+"<br>")
//document.write(Math.min(2,45,33,78,62,98)+"<br>")
//document.write(Math.random()*100+"<br>")




let one=document.getElementById("Math")
setInterval(demo,1000)
setTimeout(demo,4000)
let a=0;
function demo()
{
a=a+1;
if(a>=3){
closeInterval(one)
}
one.style.fontSize=a+"rem"
one.style.color="red"
}
