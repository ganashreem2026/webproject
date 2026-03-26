document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

fetch("http://localhost:3000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({username,password})
})
.then(res=>res.text())
.then(data=>{
if(data === "Login Successful"){
window.location.href = "dashboard.html";
}else{
alert("Invalid Login");
}
});

});