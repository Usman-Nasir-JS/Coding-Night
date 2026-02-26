console.log("Hello signin!");


function signIn() {

    let name = document.getElementById("user-name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");
    
    if (name === "" || email === "" || password === "") {
        message.innerText = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    // ===== Get ALL USERS from localStorage =====
    
    let allUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (allUsers.length === 0) {
        Swal.fire({
            icon: "error",
            title: "No Account Found!",
            text: "Please Sign Up first."
        });
        return;
    }

    // ===== Find matching user =====
    
    let matchedUser = allUsers.find(
        user => user.userEmail === email && user.userPassword === password && user.fullName === name
    );

    // If NO match found
    
    if (!matchedUser) {

        Swal.fire({
            icon: "error",
            title: "Invalid Details!",
            text: "Please try again."
        });
     
        return;
    }

    // ===== If match FOUND (Login Success) =====
    
    let timerInterval;

    Swal.fire({
        title: "Wait, verifying your account!",
        html: "Verifying... <b></b>",
        timer: 2000,
        timerProgressBar: true,
     
        didOpen: () => {
            Swal.showLoading();
            const timer = Swal.getPopup().querySelector("b");
            timerInterval = setInterval(() => {
                timer.textContent = `${Swal.getTimerLeft()}`;
            }, 100);
        },
     
        willClose: () => {
            clearInterval(timerInterval);
        }
    });


    setTimeout(() => {
     
        message.innerHTML = "Logged in successfully 😎";
        message.style.color = "green";
    
    }, 2000);

    
    setTimeout(() => {
        window.location.href = "index.html";
    }, 2800);
}
