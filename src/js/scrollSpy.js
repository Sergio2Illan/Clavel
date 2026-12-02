export function initScrollSpy() {
  const sections = document.querySelectorAll("#hero, section");
  const links = document.querySelectorAll(".nav__link");

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        const id = entrada.target.id;

        links.forEach((link) => {
          link.classList.remove("active");
        });

        const activeLink = document.querySelector(`nav a[href='#${id}']`);

        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  },{
    threshold: 0.5
  });

  sections.forEach(section =>{
    observer.observe(section)
  })
}
