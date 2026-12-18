 let cls=document.getElementById("close")
 let open1=document.getElementById("open")
 let form1=document.querySelector(".form")

// Add method
//  cls.addEventListener("click",function(){
//      form1.classList.add("form2")
//      document.querySelector(".form2").style.display="none"
//  })
//
//  open1.addEventListener("click",function(){
//      form1.style.display="block"
//  })


//Remove method
//   form1.classList.remove("form")     //removes the css code


//Toggle method
//   cls.addEventListener("click",function() {
//       form1.classList.toggle("demo")
//   })

// Contain method
// let t=form1.classList.contains("form")
// console.log(t)
// let f=form1.classList.contains("demo")
// console.log(f)


// Replace method
let two=document.querySelector(".one")
two.classList.replace("one","three")
document.querySelector(".three").style.color="red"