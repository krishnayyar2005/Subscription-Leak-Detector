// Smooth-scrolls to an in-page section while offsetting for the 64px fixed landing navbar.
export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const headerOffset = 64;
  const offsetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}
