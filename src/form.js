//let form1=document.getElementById("form")
//let fetchname1=document.getElementById("fetchname")
//let fetchage1=document.getElementById("fetchage")
//let displayname1=document.getElementById("displayname")
//
//form1.addEventListener("submit",function(e){                //submit
//e.preventDefault()
//
//let name1=fetchname1.value
//let age1=fetchage1.value
//
//displayname1.innerText=name1 +" "+ age1
//displayname1.innerHTML=name1 +"<br>"+ age1
//
//form1.reset()                                           //reset
//})



// Focus/Blur
let fetchname1=document.getElementById("fetchname")

fetchname1.addEventListener("focus",function(e){
e.target.style.backgroundColor="yellow"
})

fetchname1.addEventListener("blur",function(e){
e.target.style.backgroundColor="white"
})