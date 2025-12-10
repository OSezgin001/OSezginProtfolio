document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("nav-toggle");

  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.textContent = "Gönderiliyor...";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          statusEl.textContent = "Mesajın iletildi. En kısa sürede dönüş yapacağım.";
          form.reset();
        } else {
          statusEl.textContent = "Bir hata oluştu. Lütfen daha sonra tekrar dene.";
        }
      } catch (error) {
        statusEl.textContent = "Bağlantı hatası. Lütfen internetini kontrol et.";
      }
    });
  }
});
