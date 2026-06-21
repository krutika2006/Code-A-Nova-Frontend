// EmailJS
emailjs.init("aoPqxtvr1vT7Wb40A");

// Doctor Modal
function showDoctor(name, spec, info) {
    document.getElementById("docName").innerText = name;
    document.getElementById("docSpec").innerText = spec;
    document.getElementById("docInfo").innerText = info;

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// Accordion
function toggle(btn) {
    const content = btn.nextElementSibling;

    if (content.style.display === "block") {
        content.style.display = "none";
    } else {
        content.style.display = "block";
    }
}

// Appointment Form
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Appointment Booked Successfully ✅");
    this.reset();
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const status = document.getElementById("status");

    const params = {
        name: document.getElementById("cname").value,
        email: document.getElementById("cemail").value,
        message: document.getElementById("message").value
    };

    status.innerText = "Sending...";

    emailjs.send(
        "service_3tqmaf4",
        "template_qx99hhf",
        params
    )
    .then(() => {
        status.innerText = "Message Sent Successfully ✅";
        this.reset();
    })
    .catch((error) => {
        console.error(error);
        status.innerText = "Failed To Send Message ❌";
    });
});