// Project data
const projectData = {
  ecommerce: {
    title: "E-Commerce Website",
    description:
      "Website toko online modern dengan fitur lengkap untuk bisnis e-commerce.",
    features: [
      "🛒 Katalog produk dengan kategori",
      "💳 Sistem keranjang belanja",
      "📱 Responsive design untuk semua device",
      "🔍 Fitur pencarian produk",
      "📊 Dashboard admin sederhana",
      "🚚 Halaman checkout",
      "⭐ Halaman detail produk",
      "📧 Form kontak terintegrasi",
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript", "CSS3"],
    timeline: "2-3 minggu pengembangan",
    complexity: "Intermediate",
    price: "Rp 2.500.000 - Rp 4.000.000",
  },
  company: {
    title: "Company Profile Website",
    description:
      "Website company profile profesional untuk membangun kredibilitas bisnis.",
    features: [
      "🏢 Halaman About Us yang menarik",
      "💼 Showcase layanan/produk",
      "📱 Fully responsive design",
      "📧 Contact form yang berfungsi",
      "📍 Integrasi Google Maps",
      "📊 Galeri foto/video",
      "🎯 Call-to-action yang efektif",
      "⚡ Loading speed yang optimal",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "jQuery"],
    timeline: "1-2 minggu pengembangan",
    complexity: "Basic to Intermediate",
    price: "Rp 1.500.000 - Rp 3.000.000",
  },
  portfolio: {
    title: "Personal Portfolio Website",
    description:
      "Website portfolio personal yang elegan untuk showcase karya dan skill.",
    features: [
      "🎨 Showcase project yang menarik",
      "✨ Animasi smooth dan modern",
      "📱 Mobile-first responsive design",
      "💼 Halaman About Me",
      "🛠️ Skills dan experience section",
      "📧 Contact form integration",
      "🌙 Dark/light theme (opsional)",
      "⚡ Performance yang optimal",
    ],
    technologies: ["React", "Tailwind CSS", "Framer Motion", "JavaScript"],
    timeline: "1-2 minggu pengembangan",
    complexity: "Intermediate",
    price: "Rp 1.200.000 - Rp 2.500.000",
  },
};

// WhatsApp order function
function orderProject(projectId) {
  const project = projectData[projectId];
  const phoneNumber = "6281234492245"; // Ganti dengan nomor WhatsApp Anda

  const message = `Halo! Saya tertarik untuk memesan website seperti ini:

📋 *${project.title}*
${project.description}

💰 *Estimasi Budget:* ${project.price}
⏱️ *Timeline:* ${project.timeline}
🛠️ *Teknologi:* ${project.technologies.join(", ")}

Saya ingin mendiskusikan lebih lanjut tentang:
- Detail fitur yang dibutuhkan
- Customisasi design
- Timeline pengerjaan
- Harga final

Apakah bisa kita diskusi lebih lanjut? Terima kasih! 😊`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(whatsappUrl, "_blank");
}

// Show project details
function showProjectDetails(projectId) {
  const project = projectData[projectId];
  const modal = document.getElementById("projectModal");
  const title = document.getElementById("modalTitle");
  const content = document.getElementById("modalContent");

  title.textContent = project.title;
  content.innerHTML = `
                <p class="text-lg">${project.description}</p>
                
                <div>
                    <h4 class="text-xl font-semibold text-white mb-3">✨ Key Features</h4>
                    <ul class="space-y-2">
                        ${project.features
                          .map((feature) => `<li>${feature}</li>`)
                          .join("")}
                    </ul>
                </div>
                
                <div>
                    <h4 class="text-xl font-semibold text-white mb-3">🛠️ Technologies</h4>
                    <div class="flex flex-wrap gap-2">
                        ${project.technologies
                          .map(
                            (tech) =>
                              `<span class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">${tech}</span>`
                          )
                          .join("")}
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <h4 class="text-lg font-semibold text-white mb-2">⏱️ Timeline</h4>
                        <p>${project.timeline}</p>
                    </div>
                    <div>
                        <h4 class="text-lg font-semibold text-white mb-2">🎯 Complexity</h4>
                        <p>${project.complexity}</p>
                    </div>
                </div>
                
                <div class="bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-4 rounded-lg border border-purple-500/20">
                    <p class="text-sm">💡 <strong>Interested in a similar project?</strong> Let's discuss how we can bring your vision to life with modern technologies and best practices.</p>
                </div>
            `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

// Show tech stack info
function showTechStack(projectId) {
  const project = projectData[projectId];
  const modal = document.getElementById("projectModal");
  const title = document.getElementById("modalTitle");
  const content = document.getElementById("modalContent");

  title.textContent = `${project.title} - Tech Stack`;
  content.innerHTML = `
                <div class="space-y-6">
                    <p class="text-lg">Teknologi dan tools yang digunakan dalam project ini:</p>
                    
                    <div class="grid gap-4">
                        ${project.technologies
                          .map(
                            (tech) => `
                            <div class="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg">
                                <div class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-sm font-bold">
                                    ${tech.charAt(0)}
                                </div>
                                <div>
                                    <div class="font-medium text-white">${tech}</div>
                                    <div class="text-sm text-gray-400">${getTechDescription(
                                      tech
                                    )}</div>
                                </div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                    
                    <div class="bg-gradient-to-r from-green-500/10 to-blue-500/10 p-4 rounded-lg border border-green-500/20">
                        <p class="text-sm">🚀 <strong>Why these technologies?</strong> Dipilih berdasarkan scalability, performance, dan maintainability untuk hasil yang optimal.</p>
                    </div>
                </div>
            `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

// Get tech description
function getTechDescription(tech) {
  const descriptions = {
    React: "Frontend library untuk UI yang interaktif",
    "Node.js": "Runtime JavaScript untuk backend",
    MongoDB: "NoSQL database yang fleksibel",
    Flutter: "Framework untuk mobile app development",
    Firebase: "Backend-as-a-Service platform",
    "Vue.js": "Progressive JavaScript framework",
    GSAP: "Library untuk animasi yang powerful",
    "Three.js": "3D graphics library untuk web",
    "Stripe API": "Payment processing platform",
    "Socket.io": "Real-time communication",
    "Tailwind CSS": "Utility-first CSS framework",
    "REST API": "Architectural style untuk web services",
    "Biometric Auth": "Secure authentication method",
    "Push Notifications": "Real-time messaging system",
    "CSS3 Animations": "Native CSS animation capabilities",
    Netlify: "Modern web hosting platform",
  };
  return descriptions[tech] || "Modern web technology";
}

// Close modal
function closeModal() {
  const modal = document.getElementById("projectModal");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
document.getElementById("projectModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeModal();
  }
});

// Smooth scrolling
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth",
  });
}

// Navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Typing animation
const typingTexts = [
  "Creative Developer",
  "UI/UX Designer",
  "Full Stack Developer",
  "Problem Solver",
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeText() {
  const currentText = typingTexts[textIndex];

  if (isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    typeSpeed = 500;
  }

  setTimeout(typeText, typeSpeed);
}

// Start typing animation
typeText();

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in-up").forEach((el) => {
  observer.observe(el);
});

// Skills animation
const skillsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const skillBars = entry.target.querySelectorAll(".skill-progress");
        skillBars.forEach((bar) => {
          const width = bar.getAttribute("data-width");
          setTimeout(() => {
            bar.style.width = width;
          }, 500);
        });
      }
    });
  },
  { threshold: 0.5 }
);

const skillsSection = document.getElementById("skills");
if (skillsSection) {
  skillsObserver.observe(skillsSection);
}

// Mobile menu
document.getElementById("mobile-menu").addEventListener("click", () => {
  const mobileNav = document.getElementById("mobile-nav");
  const hamburgerIcon = document.getElementById("hamburger-icon");
  const closeIcon = document.getElementById("close-icon");

  mobileNav.classList.toggle("hidden");
  hamburgerIcon.classList.toggle("hidden");
  closeIcon.classList.toggle("hidden");
});

// Close mobile menu when clicking on links
document.querySelectorAll("#mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const mobileNav = document.getElementById("mobile-nav");
    const hamburgerIcon = document.getElementById("hamburger-icon");
    const closeIcon = document.getElementById("close-icon");

    mobileNav.classList.add("hidden");
    hamburgerIcon.classList.remove("hidden");
    closeIcon.classList.add("hidden");
  });
});

// Form submission
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();

  // Simple form validation
  const name = e.target.querySelector('input[type="text"]').value;
  const email = e.target.querySelector('input[type="email"]').value;
  const message = e.target.querySelector("textarea").value;

  if (name && email && message) {
    alert(
      "Thank you! Your message has been sent. I will get back to you soon."
    );
    e.target.reset();
  } else {
    alert("Please fill in all fields.");
  }
});

// Add some interactive effects
document.querySelectorAll(".card-hover").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});
