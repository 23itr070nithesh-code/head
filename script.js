// Fixed login credentials
const EMAIL = "admin@gmail.com";
const PASSWORD = "12345";

// Login function
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === EMAIL && password === PASSWORD) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("gameBox").classList.remove("hidden");
  } else {
    alert("Invalid Email or Password");
  }
}

// Spin coin function
function spinCoin() {
  const result = Math.random() < 0.5 ? "HEAD" : "TAIL";
  document.getElementById("result").innerText = "Result: " + result;
}

// Logout
function logout() {
  location.reload();
}
