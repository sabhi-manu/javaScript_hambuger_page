
let menuText = document.querySelector(".nav")
let menuBtn = document.querySelector(".menu")
menuBtn.addEventListener("click",(e)=>{
   
    menuText.classList.toggle("js_menuBtn")
})

let main= document.querySelector("main")
main.addEventListener("click",()=>{
    menuText.classList.remove("js_menuBtn")
   
 
})

let navLink = document.querySelectorAll(".navLinks a")

navLink.forEach((val)=>{
    val.addEventListener("click",(e)=>{
          menuText.classList.remove("js_menuBtn")
    })
})