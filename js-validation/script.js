function showError(id,message){
document.getElementById(id).innerText = message
}

const validateEmail = (email) => {
return /\S+@\S+\.\S+/.test(email)
}

const validatePassword = (password) => {
return /^(?=.*[A-Z])(?=.*[@#$%!&]).{8,}$/.test(password)
}


document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault()

let fname=document.getElementById("fname").value
let lname=document.getElementById("lname").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

let valid=true

if(fname===""){
showError("fnameError","First Name Required")
valid=false
}

if(lname===""){
showError("lnameError","Last Name Required")
valid=false
}

if(!validateEmail(email)){
showError("emailError","Invalid Email")
valid=false
}

if(!validatePassword(password)){
showError("passError","Password must contain uppercase & special character")
valid=false
}

if(valid){
alert("Form Submitted Successfully")
}

})