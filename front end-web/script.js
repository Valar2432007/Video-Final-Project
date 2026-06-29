const API_URL = "/api";

async function register() {
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if (email === "" || password === "") {
        document.getElementById("regMsg").innerHTML = "Fill all fields";
        return;
    }

    try {
        const response = await fetch(API_URL + "/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email: email, password: password })
        });

        const data = await response.json();

        if (!response.ok) {
            document.getElementById("regMsg").innerHTML =
                data.message || "Registration failed";
            return;
        }

        document.getElementById("regMsg").innerHTML = "Registration Successful";

        setTimeout(function () {
            window.location.href = "login.html";
        }, 1000);
    } catch (error) {
        document.getElementById("regMsg").innerHTML = "Backend is not running";
    }
}

async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch(API_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email: email, password: password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("currentUser", data.user.email);
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("loginMsg").innerHTML =
                data.message || "Invalid Credentials";
        }
    } catch (error) {
        document.getElementById("loginMsg").innerHTML = "Backend is not running";
    }
}

function downloadVideo(title) {
    const downloads = JSON.parse(localStorage.getItem("downloads")) || [];

    downloads.push(title);
    localStorage.setItem("downloads", JSON.stringify(downloads));
    alert(title + " Downloaded Successfully");
}

function likeVideo(btn) {
    const count = btn.nextElementSibling;
    count.innerText = Number(count.innerText) + 1;
}

function subscribe(btn) {
    btn.innerText = btn.innerText === "Subscribe" ? "Subscribed" : "Subscribe";
}

function addComment() {
    const text = document.getElementById("commentInput").value;
    const li = document.createElement("li");

    li.innerText = text;
    document.getElementById("comments").appendChild(li);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
