
function show(id) { let el = document.getElementById(id); if (el) el.style.display = "block"; }
function hide(id) { let el = document.getElementById(id); if (el) el.style.display = "none"; }




function login() {
    const data = {
        type: "login",
        username: document.getElementById("user").value,
        password: document.getElementById("pass").value
    };

    fetch("https://cautious-fortnight-7v45pprj7jwq2qjg-5000.app.github.dev/login", {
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
