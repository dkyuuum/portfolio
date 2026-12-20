// 스크롤하면 상단 바에 구분선과 이름 표시
const topbar = document.getElementById("topbar");
const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 240);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 지금 보고 있는 섹션을 상단 메뉴에 표시
const links = [...document.querySelectorAll(".topbar-nav a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((a) => {
        const on = a.getAttribute("href") === "#" + e.target.id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
  }),
  { rootMargin: "-30% 0px -60% 0px" }
);
sections.forEach((s) => io.observe(s));
