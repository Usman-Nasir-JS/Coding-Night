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

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");
    document.getElementById("themeToggle").checked = true;

}

function toggleTheme(){

    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode")?"dark":"light");

}

function signout() {

    Swal.fire({
        title: "Are you sure",
        text: "You want to signout your account",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "signout it!"
    })
    
    .then((result) => {
       
        if (result.isConfirmed) { 
            Swal.fire({
                title: "SignOut!",
                text: "You are succsessfully signouted",
                icon: "success"
            });
            
            window.location.href = "signin.html";
        }
    
    });

}

let searchDesktop = document.getElementById("searchInputDesktop");
let searchMobile = document.getElementById("searchInputMobile");

function searchPosts(query) {

    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    
    let container = document.getElementById("postContainer");
    container.innerHTML = "";

    posts
        .filter(post => post.title.toLowerCase().includes(query.toLowerCase()))
    
        .forEach(post => {
            
            // Initialize reactions
            if (!post.reactions) post.reactions = { "👍": 0, "❤️": 0, "😂": 0, "😮": 0, "😢": 0, "😡": 0 };
        
            if (!post.userReaction) post.userReaction = null;

            container.innerHTML += `
    
                <div class="rounded-xl shadow-lg overflow-hidden p-5">
        
                    <img src="${post.img}" class="border border-white w-full h-50 sm:h-70 md:h-90 lg:h-110 xl:h-130 2xl:h-150 object-cover rounded-lg">
            
                    <div class="pt-3">
                        <h2 class="text-xl font-bold">Title: ${post.title}</h2>
                        <p class="mt-2"><span class="font-bold">Description:</span> ${post.desc}</p>
            
                        <div class="mt-4 flex items-center gap-3 reactions">
                            ${Object.keys(post.reactions).map(emoji => `
                                <button class="emoji-btn px-3 py-1 rounded cursor-pointer text-xl"      data-emoji="${emoji}">
                                    ${emoji} 
                                    <span class="count font-medium">${post.reactions[emoji]}</span>
                                </button>
                            `).join('')}
                        </div>

                        <div class="mt-4 space-y-3">
                            <button onclick="editPost(${post.id})" class="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700">Edit</button>
                            <button onclick="deletePost(${post.id})" class="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Delete</button>
                        </div>
            
                    </div>
        
                </div>
            `;
        });

}

// Desktop search

if (searchDesktop) {
    searchDesktop.addEventListener("input", function () {
        searchPosts(this.value);
    });
}

// Mobile search

if (searchMobile) {
    searchMobile.addEventListener("input", function () {
        searchPosts(this.value);
    });
}

function loadPosts() {

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    const container = document.getElementById("postContainer");
    container.innerHTML = "";

    posts.forEach(post => {

        // Initialize reactions
        if (!post.reactions) post.reactions = { "👍": 0, "❤️": 0, "😂": 0, "😮": 0, "😢": 0, "😡": 0 };
        
        if (!post.userReaction) post.userReaction = null;

        // Create post wrapper
        const postDiv = document.createElement("div");
        
        postDiv.className = "rounded-xl shadow-lg overflow-hidden p-5 mb-6";

        postDiv.innerHTML = `
            
            <img src="${post.img}" class="border border-white w-full h-50 sm:h-70 md:h-90 lg:h-110 xl:h-130 2xl:h-150 object-cover rounded-lg">
                
            <div class="pt-3">
                <h2 class="text-xl font-bold">Title: ${post.title}</h2>
                <p class="mt-2"><span class="font-bold">Description:</span> ${post.desc}</p>
                
                <div class="mt-4 flex items-center gap-3 reactions">
                    ${Object.keys(post.reactions).map(emoji => `
                        <button class="emoji-btn px-1.5 sm:px-3 py-1 rounded cursor-pointer text-xl" data-emoji="${emoji}">
                            ${emoji} <span class="count font-medium">${post.reactions[emoji]}</span>
                        </button>
                    `).join('')}
                </div>

                <div class="mt-4 space-y-3">
                    <button onclick="editPost(${post.id})"
                        class="w-full bg-green-600 px-4 py-2 rounded hover:bg-green-700">Edit
                    </button>
                    <button onclick="deletePost(${post.id})"
                        class="w-full bg-red-600 px-4 py-2 rounded hover:bg-red-700">Delete
                    </button>
                </div>
            </div>
        
        `;

        container.appendChild(postDiv);

        // Attach emoji click events
        const emojiButtons = postDiv.querySelectorAll(".emoji-btn");
        
        emojiButtons.forEach(btn => {
        
            const emoji = btn.getAttribute("data-emoji");
            const countSpan = btn.querySelector(".count");

            // Highlight if previously reacted
            if (post.userReaction === emoji) {
                btn.classList.add();
            }

            btn.addEventListener("click", () => {
                let allPosts = JSON.parse(localStorage.getItem("posts")) || [];
                const index = allPosts.findIndex(p => p.id === post.id);

                if (post.userReaction === emoji) {
                    // Toggle off
                    post.reactions[emoji]--;
                    post.userReaction = null;
                    btn.classList.remove();
                } else {
                    // Remove previous reaction highlight
                    if (post.userReaction) {
                        const prevBtn = postDiv.querySelector(`.emoji-btn[data-emoji="${post.userReaction}"]`);
                        if (prevBtn) prevBtn.classList.remove();
                        post.reactions[post.userReaction]--;
                    }
                    // Add new reaction
                    post.reactions[emoji]++;
                    post.userReaction = emoji;
                    btn.classList.add();
                }

                // Update counts
                emojiButtons.forEach(b => {
                    const e = b.getAttribute("data-emoji");
                    const span = b.querySelector(".count");
                    span.innerText = post.reactions[e];
                });

                // Save to localStorage
                if (index !== -1) {
                    allPosts[index].reactions = post.reactions;
                    allPosts[index].userReaction = post.userReaction;
                    localStorage.setItem("posts", JSON.stringify(allPosts));
                }

            });

        });

    });

}

function deletePost(id) {

    const swalWithBootstrapButtons = Swal.mixin({

        customClass: {
            confirmButton: "bg-green-600 text-white px-5 py-2 m-2 hover:bg-green-700",
            cancelButton: "bg-red-600 text-white px-5 py-2 m-2 hover:bg-red-700"
        },

        buttonsStyling: false
    
    });

    swalWithBootstrapButtons.fire({
       
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: false

    })

    .then((result) => {

        // ========== USER CONFIRMED DELETE ==========
        if (result.isConfirmed) {

            let posts = JSON.parse(localStorage.getItem("posts")) || [];
            posts = posts.filter(p => p.id !== id);

            localStorage.setItem("posts", JSON.stringify(posts));

            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Your post has been deleted.",
                icon: "success"
            });

            loadPosts(); // refresh posts
        }

        // ========== USER CANCELLED ==========
        else if (result.dismiss === Swal.DismissReason.cancel) {

            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Your post is safe :)",
                icon: "error"
            });

        }

    });
    
}


function editPost(id) {

    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    let post = posts.find(p => p.id === id);

    localStorage.setItem("editPost", JSON.stringify(post)); // save editing post
    window.location.href = "addpost.html"; // go to addpost page
}


loadPosts();
