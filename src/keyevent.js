let fetchname1=document.getElementById("fetchname")
let display1=document.getElementById("display")

fetchname1.addEventListener("keydown",function(e){
display1.innerText="you press the key " +e.key
})
fetchname1.addEventListener("keyup",function(e){
display1.innerText="you release the key " +e.key
})