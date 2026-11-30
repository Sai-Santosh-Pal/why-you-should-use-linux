const scroll = document.querySelector('.logo-scroll')

const logos = [...scroll.children]
logos.forEach(logo => {
    const clone = logo.cloneNode(true)
    clone.setAttribute('aria-hidden', 'true')
    scroll.appendChild(clone)
})

let pos = 0
const speed = 0.2

async function horizontal_scroll() {
    pos -= speed
    if (Math.abs(pos) >= scroll.scrollWidth / 2) {
        pos = 0
    }
    // console.log(pos)
    scroll.style.transform = `translateX(${pos}px)`

    requestAnimationFrame(horizontal_scroll)
}

horizontal_scroll()