function showRegister() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email == "" || password == "") {
        alert("Please fill in all fields.");
    } else {
        alert("Login successful!");
    }
}

function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("registerEmail").value;
    let password = document.getElementById("registerPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name == "" || email == "" || password == "" || confirmPassword == "") {
        alert("Please fill in all fields.");
    } 
    else if (password != confirmPassword) {
        alert("Passwords do not match.");
    } 
    else {
        alert("Registration successful!");
    }
}