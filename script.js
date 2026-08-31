console.log("Write javascript code here");

// Add event listener to the log in button elements
const btn = document.querySelector(".scroll_link");
const outer = document.querySelector(".outer");

btn.addEventListener("click", ()=>{
    console.log("Button clicked");
    outer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
})
//  add event listener to the eye icon
const passwordInput = document.getElementById("passwordInput")
let eyeIcon = document.querySelector(".eye")
document.querySelector(".eye").addEventListener("click",()=>{
    if(passwordInput.type === "password"){
        passwordInput.type = "text"
        eyeIcon.src = "img/hide.png"
    }
    else{
        passwordInput.type = "password"
        eyeIcon.src = "img/view.png"
    }
})


