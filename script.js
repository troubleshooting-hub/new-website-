/* 🔑 Replace with your real EmailJS key */
emailjs.init("DC74P-kXQgzi2Lg28");

/* Greeting */
function setGreeting() {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) greeting = "Good Morning Chellakutty ☀️";
    else if (hour < 18) greeting = "Good Afternoon Chellakutty 🌸";
    else greeting = "Good Evening Chellakutty 🌙";

    document.getElementById("greeting").innerText = greeting;
}
setGreeting();

/* Love Burst Animation */
function loveBurst() {
    const symbols = ["🌹", "💖", "💘", "💕"];

    for (let i = 0; i < 20; i++) {
        let item = document.createElement("div");
        item.classList.add("love-float");
        item.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        item.style.left = Math.random() * 100 + "vw";
        item.style.bottom = "0px";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 3000);
    }
}

/* Run on page load */
window.addEventListener("load", loveBurst);

/* Run on every button click */
document.addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON") {
        loveBurst();
    }
});

/* Modal */
function openModal() {
    document.getElementById("modal").classList.add("active");
}

function closeModal() {
    document.getElementById("modal").classList.remove("active");
}

/* Love Buttons */
function loveYou() {
    document.getElementById("customMessage").innerText =
        "No no no… I Love You More 😌💖";
}

function loveYouMore() {
    document.getElementById("customMessage").innerText =
        "Impossible! My Love is Infinite ♾️💞";
}

/* Send Email */
function sendLoveMessage() {
    const message = document.getElementById("loveMessage").value;

    if (!message) {
        alert("Write something first Chellakutty 💕");
        return;
    }

    emailjs.send("service_ogt7tbc", "template_czmq36w", {
        message: message,
        website_link: window.location.href
    })
    .then(function () {
        showPopup();
        document.getElementById("loveMessage").value = "";
    })
    .catch(function () {
        alert("Email failed 💔 Check keys");
    });
}

/* Popup */
function showPopup() {
    const popup = document.getElementById("popup");
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 4000);
}