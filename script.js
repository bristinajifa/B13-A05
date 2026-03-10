function handleLogin() {

    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "admin123") {
        window.location.href = "main.html";
    } 
    
    else {
        alert("Invalid username or password!");
    }

}
