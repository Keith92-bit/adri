function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    // ACCOUNT 1
    if (user === "Keith" && pass === "Keith123") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("portfolioPage").style.display = "block";
    }

    // ACCOUNT 2
    else if (user === "Maria" && pass === "Maria123") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("portfolioPage").style.display = "block";
    }

    // ACCOUNT 3
    else if (user === "Joshua" && pass === "Joshua123") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("portfolioPage").style.display = "block";
    }

    else {
        document.getElementById("error").innerText = "Invalid username or password";
    }
}

function showContent(id) {
    let sections = document.querySelectorAll(".section");
    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(id).classList.add("active");
}
