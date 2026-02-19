function showLogin() {
    document.getElementById("loginForm").classList.add("active-form");
    document.getElementById("registerForm").classList.remove("active-form");
    document.getElementById("loginBtn").classList.add("active");
    document.getElementById("registerBtn").classList.remove("active");
}

function showRegister() {
    document.getElementById("registerForm").classList.add("active-form");
    document.getElementById("loginForm").classList.remove("active-form");
    document.getElementById("registerBtn").classList.add("active");
    document.getElementById("loginBtn").classList.remove("active");
}

function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

function register() {
    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    if (!name || !email || !password) {
        document.getElementById("registerMessage").innerText = "All fields required!";
        return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    document.getElementById("registerMessage").innerText = "Registered Successfully ✅";
}

function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        document.getElementById("loginMessage").innerText = "No user found!";
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        document.getElementById("loginMessage").innerText = "Login Successful 🎉";
    } else {
        document.getElementById("loginMessage").innerText = "Invalid Credentials ❌";
    }
}
