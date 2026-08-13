
function show(id) { let el = document.getElementById(id); if (el) el.style.display = "block"; }
function hide(id) { let el = document.getElementById(id); if (el) el.style.display = "none"; }




function login() {
    const data = {
        type: "login",
        username: document.getElementById("user").value,
        password: document.getElementById("pass").value
    };

    fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(res => {

        // If Python sent HTML, login succeeded
        if (res.html) {
            document.getElementById("main").innerHTML = res.html;
            return;
        }

        // Otherwise, show the error message
        document.getElementById("result").innerText = res.message;
    });
}
