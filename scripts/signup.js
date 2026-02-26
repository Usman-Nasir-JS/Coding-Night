console.log("Hello signup!");


function signUp() {

    let name = document.getElementById("user-name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    // Empty field validation

    if (name === "" || email === "" || password === "") {
        message.innerText = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    // ===== Get existing users (if any) =====

    let allUsers = JSON.parse(localStorage.getItem("users")) || [];

    // ===== Check if email already exists =====

    let check = allUsers.find(user => user.userEmail === email);

    if (check) {

        Swal.fire({
            icon: "error",
            title: "Email Already Registered!",
            text: "Go and Sign In now."
        });
        
        return;
    }

    // ===== New user object =====

    let userData = {

        fullName: name,
        userEmail: email,
        userPassword: password
   
    };

    // ===== Add to array =====

    allUsers.push(userData);

    // ===== Save back to localStorage =====

    localStorage.setItem("users", JSON.stringify(allUsers));

    // ===== Success Alert =====
    
    Swal.fire({
        title: "Sign Up Successful!",
        text: "Redirecting...",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
    });
    
    setTimeout(() => {
        window.location.href = "signin.html";
    }, 1800);

}
