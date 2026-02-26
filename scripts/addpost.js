console.log("Hello world!");


function menuBtn() {

    const menu = document.getElementById("mobileMenu");

    if (menu.classList.contains("hidden")) {
        // show
        menu.classList.remove("hidden");
    
        setTimeout(() => {
            menu.classList.remove("opacity-0", "scale-95");
        }, 10);
    
    } else {
        // hide
        menu.classList.add("opacity-0", "scale-95");
    
        setTimeout(() => {
            menu.classList.add("hidden");
        }, 300);
    
    }
}

// DARK MODE

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");
    document.getElementById("themeToggle").checked = true;

}

function toggleTheme(){

    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode")?"dark":"light");

}

function showImg(e) {

    const file = e.target.files[0];

    if (!file) return;

    img.src = URL.createObjectURL(file);
    box.classList.add("hidden");
    preview.classList.remove("hidden");

}

function showImg(e) {

    const file = e.target.files[0];
    
    if (!file) return;

        const reader = new FileReader();
        reader.onload = function(event) {
        document.getElementById("img").src = event.target.result;  // base64 assign
    };
    
    reader.readAsDataURL(file);  // convert to base64

    document.getElementById("box").classList.add("hidden");
    document.getElementById("preview").classList.remove("hidden");
}

function savePost() {
    
    const title = document.getElementById("title").value.trim();
    const desc = document.getElementById("desc").value.trim();
    const img = document.getElementById("img").src;

    if (!img || img.includes("undefined")) {
        
        Swal.fire({
            title: "Please fill all fields",
            icon: "warning",
            draggable: false
        });

        return;
    }

    if (!title || !desc) {
        
        Swal.fire({
            title: "Please fill all fields",
            icon: "warning",
            draggable: false
        });

        return;
    }

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.push({
        id: Date.now(),
        title,
        desc,
        img
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    Swal.fire({
        position: "top-center",
        icon: "success",
        title: "Your work has been saved",
        showConfirmButton: false,
        timer: 1500
    });

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000)

}

window.onload = () => {

    let editData = JSON.parse(localStorage.getItem("editPost"));

    if (editData) {

        document.getElementById("img").src = editData.img;
        document.getElementById("preview").classList.remove("hidden");
        document.getElementById("box").classList.add("hidden");

        document.getElementById("title").value = editData.title;
        document.getElementById("desc").value = editData.desc;

        document.getElementById("postBtn").innerText = "Update Post"; // change button text
    }
};

function savePost() {

    let img = document.getElementById("img").src;
    let title = document.getElementById("title").value.trim();
    let desc = document.getElementById("desc").value.trim();
    let editData = JSON.parse(localStorage.getItem("editPost"));

    // Empty Validation
    if (!img || img.includes("undefined") || !title || !desc) {
        Swal.fire({
            title: "Please fill all fields",
            icon: "warning",
            draggable: false
        });
        return;
    }

    // =============== EDIT MODE ===============
    if (editData) {

        Swal.fire({
            title: "Do you want to save the changes?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Save",
            denyButtonText: `Don't save`
        }).then((result) => {

            // =============== SAVE — bring post UP ===============
            if (result.isConfirmed) {

                let posts = JSON.parse(localStorage.getItem("posts")) || [];

                // Remove old post
                posts = posts.filter(p => p.id !== editData.id);

                // Add updated post TO TOP
                posts.unshift({
                    id: editData.id,
                    img,
                    title,
                    desc
                });

                localStorage.setItem("posts", JSON.stringify(posts));
                localStorage.removeItem("editPost");

                Swal.fire("Saved!", "", "success");

                setTimeout(() => window.location.href = "index.html", 1200);
            }

            // =============== DON'T SAVE ===============
            else if (result.isDenied) {

                // Clear fields
                document.getElementById("title").value = "";
                document.getElementById("desc").value = "";
                document.getElementById("img").src = "";

                // No changes to posts array
                localStorage.removeItem("editPost");

                Swal.fire("Changes are not saved", "", "info");

                setTimeout(() => window.location.href = "index.html", 1200);
            }
        });

        return;
    }

    // =============== NEW POST ===============
    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.unshift({
        id: Date.now(),
        img,
        title,
        desc
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    Swal.fire({
        position: "top-center",
        icon: "success",
        title: "Your post has been added",
        showConfirmButton: false,
        timer: 1500
    });

    setTimeout(() => window.location.href = "index.html", 1200);
}
