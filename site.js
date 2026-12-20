// Email button: opens the visitor's email app and also copies the address,
// because many computers have no email app set up.
const mail = document.getElementById("email-link");
const mailText = mail.querySelector("span");
const address = mailText.textContent;

mail.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address);
    mailText.textContent = "Address copied";
    mail.classList.add("copied");
    setTimeout(() => {
      mailText.textContent = address;
      mail.classList.remove("copied");
    }, 2500);
  } catch {
    // Copying is blocked in this browser. The address stays visible on the button.
  }
});

// Contact form: sends to Formspree without leaving the page.
const form = document.getElementById("contact-form");
const statusBox = document.getElementById("form-status");
const button = form.querySelector("button");

function show(text, ok) {
  statusBox.textContent = text;
  statusBox.className = ok ? "ok" : "";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  button.disabled = true;
  show("Sending...", false);
  try {
    const reply = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!reply.ok) throw new Error(reply.status);
    form.reset();
    show("Message sent. Thank you, I will reply by email.", true);
  } catch {
    show("Message not sent. Please use WhatsApp or email instead.", false);
  } finally {
    button.disabled = false;
  }
});
