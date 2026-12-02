export function initLightBox() {
    const images = document.querySelectorAll('.grid__img')
    const imgLightbox = document.getElementById('imgLightbox')
    const lightbox = document.getElementById('lightbox')
    const close = document.getElementById('close')

    images?.forEach(image => {
        image.addEventListener('click', () => {
            imgLightbox.src = image.src
            lightbox.classList.add('active')
        })
    })

    close.addEventListener('click', () => {
        lightbox.classList.remove('active')
    })
}