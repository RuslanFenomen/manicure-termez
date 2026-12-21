// ===== Заполните свои данные =====
const TG = "zari1824";   // ник в Telegram без @
const IG = "";           // ник в Instagram (необязательно)
const PHONE = "";        // например +998901234567 (необязательно)

const msg = encodeURIComponent("Привет! Хочу записаться на маникюр, увидела твой сайт");
document.querySelectorAll(".tg").forEach(a => { a.href = `https://t.me/${TG}?text=${msg}`; a.target = "_blank"; a.rel = "noopener"; });
const ig = document.getElementById("ig"), ph = document.getElementById("ph");
IG ? ig.href = `https://instagram.com/${IG}` : ig.remove();
PHONE ? ph.href = `tel:${PHONE}` : ph.remove();

// Карусель
new Swiper("#sw", {
  effect: "coverflow", centeredSlides: true, slidesPerView: "auto", loop: true, grabCursor: true, speed: 800,
  coverflowEffect: { rotate: 28, stretch: -10, depth: 160, modifier: 1, slideShadows: false },
  autoplay: { delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { prevEl: ".nav.prev", nextEl: ".nav.next" }
});

// Появление при скролле
document.querySelectorAll(".why article").forEach((n, i) => n.style.setProperty("--d", i * .12 + "s"));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(n => io.observe(n));

// Лёгкий параллакс первого экрана
const art = document.querySelector(".hero-art");
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  let t = false;
  addEventListener("scroll", () => { if (t) return; t = true; requestAnimationFrame(() => { art.style.transform = `translateY(${Math.min(scrollY, 600) * .12}px)`; t = false; }); }, { passive: true });
}
