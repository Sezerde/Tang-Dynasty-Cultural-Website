const background = document.querySelector(".background")

document.addEventListener('scroll', () => {
    const scrollY = window.scrollY

    if (scrollY !== 0) {
        background.style.backgroundPosition = `calc(50% + ${scrollY}px) calc(50% + ${scrollY}px)`
    } else {
        background.style.backgroundPosition = ''
    }
})

const text = document.querySelector('.text');
text.innerHTML = text.textContent.replace(/\S/g, "<span>$&</span>")

const letters = document.querySelectorAll("span");
for (let i = 0; i < letters.length; i++) {
    letters[i].addEventListener('mouseover', function () {
        letters[i].classList.add('active')
    })
}