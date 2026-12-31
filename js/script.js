document.addEventListener("DOMContentLoaded", () => {
  // 1. Karanlık / Aydınlık Tema (localStorage destekli)
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("apex-theme") || "dark";

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    }
    localStorage.setItem("apex-theme", theme);
  };

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // 2. Mobil Menü Aç / Kapat
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Kayan Üye Yorumları (Ana Sayfa)
  const slides = document.querySelectorAll(".testimonial-card");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (slides.length > 0 && prevBtn && nextBtn) {
    let currentSlide = 0;

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
      });
    };

    showSlide(currentSlide);

    nextBtn.addEventListener("click", () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });

    prevBtn.addEventListener("click", () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });

    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 5000);
  }

  // 4. Program Filtreleme (Programlar Sayfası)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const programCards = document.querySelectorAll(".program-card");

  if (filterButtons.length > 0 && programCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");
        programCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          card.style.display = filter === "all" || category === filter ? "block" : "none";
        });
      });
    });
  }

  // 5. VKİ & Günlük Kalori Hesaplayıcı (Mifflin-St Jeor)
  const calcForm = document.getElementById("calcForm");
  const resetCalc = document.getElementById("resetCalc");
  const calcError = document.getElementById("calcError");
  const calcResult = document.getElementById("calcResult");
  const calcOutput = document.getElementById("calcOutput");

  if (calcForm && calcOutput && calcResult) {
    calcForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const gender = document.getElementById("gender").value;
      const age = Number(document.getElementById("age").value);
      const height = Number(document.getElementById("height").value);
      const weight = Number(document.getElementById("weight").value);
      const activity = Number(document.getElementById("activity").value);

      if (!age || !height || !weight || age < 12 || height < 100 || weight < 30) {
        calcError.textContent = "Lütfen geçerli yaş, boy ve kilo değerleri girin.";
        return;
      }

      calcError.textContent = "";
      const heightM = height / 100;
      const bmi = weight / (heightM * heightM);

      const bmr =
        gender === "male"
          ? 10 * weight + 6.25 * height - 5 * age + 5
          : 10 * weight + 6.25 * height - 5 * age - 161;

      const tdee = Math.round(bmr * activity);

      document.getElementById("bmiValue").textContent = bmi.toFixed(1);
      document.getElementById("bmrValue").textContent = `${Math.round(bmr)} kcal`;
      document.getElementById("tdeeValue").textContent = `${tdee} kcal`;
      document.getElementById("cutValue").textContent = `${Math.max(1200, tdee - 400)} kcal`;
      document.getElementById("bulkValue").textContent = `${tdee + 300} kcal`;

      const bmiBadge = document.getElementById("bmiBadge");
      bmiBadge.className = "bmi-badge";
      if (bmi < 18.5) {
        bmiBadge.textContent = "Zayıf";
        bmiBadge.classList.add("underweight");
      } else if (bmi < 25) {
        bmiBadge.textContent = "Normal";
        bmiBadge.classList.add("normal");
      } else if (bmi < 30) {
        bmiBadge.textContent = "Fazla Kilolu";
        bmiBadge.classList.add("overweight");
      } else {
        bmiBadge.textContent = "Obez";
        bmiBadge.classList.add("obese");
      }

      const percent = Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100));
      document.getElementById("bmiMarker").style.left = `${percent}%`;

      calcResult.classList.add("hidden");
      calcOutput.classList.remove("hidden");
    });

    if (resetCalc) {
      resetCalc.addEventListener("click", () => {
        calcForm.reset();
        calcError.textContent = "";
        calcOutput.classList.add("hidden");
        calcResult.classList.remove("hidden");
      });
    }
  }

  // 6. İletişim Formu Doğrulama (İletişim Sayfası)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (fullName.length < 3 || !email.includes("@") || message.length < 10) {
        formFeedback.textContent = "Lütfen tüm zorunlu alanları geçerli bilgilerle doldurun.";
        formFeedback.style.color = "#f87171";
        return;
      }

      formFeedback.textContent = `Teşekkürler ${fullName}, başvurunuz alındı! En kısa sürede dönüş yapacağız.`;
      formFeedback.style.color = "var(--accent)";
      contactForm.reset();
    });
  }
});