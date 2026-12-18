//let number=document.getElementById("one")
//let count=0;
//function increment()
//{
//count++
//number.innerText=count
//}
//function decrement()
//{
//if(count>0)
//{
//count--
//number.innerText=count
//}
//}
//function reset()
//{
//count=0
//number.innerText=count
//}




//let number=document.getElementById("one")
//let plus1=document.getElementById("plus")
//let minus1=document.getElementById("minus")
//let reset1=document.getElementById("reset")
//let count=0;
//function increment()
//{
//count++
//number.innerText=count
//}
//function decrement()
//{
//if(count>0)
//{
//count--
//number.innerText=count
//}
//}
//function reset()
//{
//count=0
//number.innerText=count
//}
//plus1.onclick=increment
//minus1.onclick=decrement
//reset1.onclick=reset




let number=document.getElementById("one")
let plus1=document.getElementById("plus")
let minus1=document.getElementById("minus")
let reset1=document.getElementById("reset")
let count=0;
function increment()
{
count++
number.innerText=count
}
function decrement()
{
if(count>0)
{
count--
number.innerText=count
}
}
function reset()
{
count=0
number.innerText=count
}
plus1.addEventListener("click",increment)
minus1.addEventListener("click",decrement)
reset1.addEventListener("click",reset)
