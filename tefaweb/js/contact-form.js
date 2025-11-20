// Konfigurasi EmailJS
const EMAILJS_CONFIG = {
  PUBLIC_KEY: "tHWG3ubuzZGQecclc",
  SERVICE_ID: "service_rxga2ms",
  TEMPLATE_ID: "template_l7b56of",
};

// Inisialisasi EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

// Fungsi untuk menangani pengiriman form
function handleFormSubmit(event) {
  event.preventDefault();

  // Tampilkan loading spinner
  const submitBtn = document.getElementById("submitBtn");
  const submitText = document.getElementById("submitText");
  const loadingSpinner = document.getElementById("loadingSpinner");

  submitText.style.display = "none";
  loadingSpinner.style.display = "inline-block";
  submitBtn.disabled = true;

  // Sembunyikan alert sebelumnya
  document.getElementById("successAlert").style.display = "none";
  document.getElementById("errorAlert").style.display = "none";

  // Kirim email menggunakan EmailJS
  emailjs
    .sendForm(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, this)
    .then(
      function () {
        // Tampilkan success alert
        document.getElementById("successAlert").style.display = "block";

        // Reset form
        document.getElementById("contactForm").reset();

        // Scroll ke alert
        document
          .getElementById("successAlert")
          .scrollIntoView({ behavior: "smooth" });
      },
      function (error) {
        // Tampilkan error alert
        document.getElementById("errorAlert").style.display = "block";
        console.error("Error:", error);
      }
    )
    .finally(function () {
      // Sembunyikan loading spinner
      submitText.style.display = "inline-block";
      loadingSpinner.style.display = "none";
      submitBtn.disabled = false;
    });
}

// Fungsi untuk validasi form
function validateForm() {
  const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll("input[required], textarea[required]");
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add("is-invalid");
    } else {
      input.classList.remove("is-invalid");
    }
  });

  return isValid;
}

// Fungsi untuk menambahkan event listener
function initializeContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      if (validateForm()) {
        handleFormSubmit.call(this, event);
      } else {
        event.preventDefault();
        // Tampilkan pesan error validasi
        document.getElementById("errorAlert").style.display = "block";
        document.getElementById("errorAlert").textContent =
          "Harap lengkapi semua field yang wajib diisi.";
      }
    });

    // Reset validasi saat user mulai mengetik
    const inputs = contactForm.querySelectorAll("input, textarea");
    inputs.forEach((input) => {
      input.addEventListener("input", function () {
        this.classList.remove("is-invalid");
        document.getElementById("errorAlert").style.display = "none";
      });
    });
  }
}

// Inisialisasi saat dokumen siap
document.addEventListener("DOMContentLoaded", function () {
  initializeContactForm();
});

// Tambahkan style untuk validasi
const style = document.createElement("style");
style.textContent = `
    .is-invalid {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
    }
`;
document.head.appendChild(style);
