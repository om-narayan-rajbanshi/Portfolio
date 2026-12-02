const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      formStatus.style.color = "#dc2626";
      formStatus.textContent = "Please fill out all fields before sending.";
      return;
    }

    formStatus.style.color = "var(--muted)";
    formStatus.textContent = "Sending...";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        formStatus.style.color = "var(--success)";
        formStatus.textContent = `Thanks, ${payload.name}. Your message has been sent!`;
        contactForm.reset();
      } else {
        formStatus.style.color = "#dc2626";
        formStatus.textContent = data.error || "Could not send message.";
      }
    } catch {
      formStatus.style.color = "#dc2626";
      formStatus.textContent = "Server error. Make sure Node is running.";
    }
  });
}