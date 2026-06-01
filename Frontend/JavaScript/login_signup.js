/* SIGN UP */

/*let signupForm = document.getElementById("signupForm")

if (signupForm) {

signupForm.addEventListener("submit", function(e){

e.preventDefault()

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let password = document.getElementById("password").value
let confirmPassword = document.getElementById("confirmPassword").value

if(name === "" || email === "" || password === ""){

alert("Please fill all fields")

}

else if(password !== confirmPassword){

alert("Passwords do not match")

}

else{

let user = {

name:name,
email:email,
password:password

}

localStorage.setItem("user", JSON.stringify(user))

alert("Account Created Successfully")

window.location.href = "login.html"

}

})

}



/* LOGIN */
/*
let loginForm = document.getElementById("loginForm")

if(loginForm){

loginForm.addEventListener("submit", function(e){

e.preventDefault()

let email = document.getElementById("loginEmail").value
let password = document.getElementById("loginPassword").value

let storedUser = JSON.parse(localStorage.getItem("user"))

if(!storedUser){

alert("No account found. Please Sign Up first")

}

else if(email === storedUser.email && password === storedUser.password){

alert("Login Successful")

localStorage.setItem("loggedIn","true")

window.location.href = "Home.html"

}

else{

alert("Invalid Email or Password")

}

})

}*/



/* AUTO FILL EMAIL */
/*
window.onload = function(){

let storedUser = JSON.parse(localStorage.getItem("user"))

if(storedUser){

let emailField = document.getElementById("loginEmail")

if(emailField){

emailField.value = storedUser.email

}

}

}
/* CHANGE LOGIN TO LOGOUT */
/*
let authButton = document.getElementById("authButton")

if(authButton){

let loggedIn = localStorage.getItem("loggedIn")

if(loggedIn === "true"){

authButton.textContent = "Logout"
authButton.href = "#"

authButton.addEventListener("click", function(){

localStorage.removeItem("loggedIn")

alert("Logged Out")

window.location.href = "login.html"

})

}

}*/


const BASE_URL = "http://127.0.0.1:8000/api/accounts";

/* ================= SIGNUP ================= */
let signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        let username = document.getElementById("username").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let res = await fetch(`${BASE_URL}/register/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password,
                confirm_password: confirmPassword
            })
        });

        let data = await res.json();

        if (res.ok) {
            alert("Account created successfully");
            window.location.href = "login.html";
        } else {
            alert(JSON.stringify(data));
        }
    });
}


/* ================= LOGIN ================= */
let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let res = await fetch(`${BASE_URL}/login/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        let data = await res.json();

        if (res.ok) {
            alert("Login successful");

            localStorage.setItem("loggedIn", "true");

            window.location.href = "home.html";
        } else {
            alert("Invalid email or password");
        }
    });
}


/* ================= LOGOUT ================= */
let authButton = document.getElementById("authButton");

if (authButton) {
    let loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn === "true") {
        authButton.textContent = "Logout";
        authButton.href = "#";

        authButton.addEventListener("click", function () {
            localStorage.removeItem("loggedIn");
            alert("Logged out");
            window.location.href = "login.html";
        });
    }
}