/* Typing Effect */

const text = "I design modern web experiences ✨";
let i = 0;

function type() {
  const el = document.getElementById("typing");

  if (!el) return;

  if (i < text.length) {
    el.textContent += text.charAt(i);
    i++;
    setTimeout(type, 50);
  }
}

window.addEventListener("DOMContentLoaded", type);


/* EmailJS */

emailjs.init("aoPqxtvr1vT7Wb40A");

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contact-form");
  const status = document.getElementById("status");

  if (!form) return;

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    status.innerText = "Sending...";

    const btn = form.querySelector("button");
    btn.disabled = true;

    const params = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };

    emailjs.send(
      "service_3tqmaf4",
      "template_qx99hhf",
      params
    )
    .then(() => {

      status.innerText = "Message Sent Successfully ✅";

      form.reset();

      btn.disabled = false;

      setTimeout(() => {
        status.innerText = "";
      }, 3000);

    })
    .catch((error) => {

      console.error(error);

      status.innerText = "Failed To Send Message ❌";

      btn.disabled = false;
    });
  });
});