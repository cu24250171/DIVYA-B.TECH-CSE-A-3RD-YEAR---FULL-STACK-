function validateForm() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    if (!email.includes("@")) {
        alert("Email must contain @ symbol");
        return false;
    }
    if (password.length < 6) {
        alert("Password must have at least 6 characters");
        return false;
    }
    return true;
}