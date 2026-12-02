export function initCarousel() {
    const carousel = document.getElementById("carousel");
    const carouselTrack = document.querySelector(".carousel__track");

    let position = 0;
    const speed = 1;
    let pause = false;

    if(!carousel || !carouselTrack) return

    // Ancho de un ciclo: los logos originales + un hueco por cada uno
    const original = carouselTrack.innerHTML;
    const gap = parseFloat(getComputedStyle(carouselTrack).gap) || 0;
    const trackWidth = carouselTrack.scrollWidth + gap;

    // Añadimos copias hasta cubrir un ciclo + el ancho visible, para que nunca quede hueco
    while (carouselTrack.scrollWidth < trackWidth + carousel.offsetWidth) {
      carouselTrack.innerHTML += original;
    }

  carousel.addEventListener('mouseenter', ()=>{
    pause = true
  })

  carousel.addEventListener('mouseleave', ()=>{
    pause = false
  })

  function animate() {
    if (!pause) {
      position -= speed;

      if(position <= -trackWidth){
        position = 0
      }

      carouselTrack.style.transform = `translateX(${position}px)`;
    }
     requestAnimationFrame(animate);
  }

  animate()
}
