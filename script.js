document.addEventListener('DOMContentLoaded', () => {
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('open');
});

const slides = document.querySelector('.slides');
const dots = document.querySelectorAll('.dots button');
let current = 0;

function next() {
    slides.append(slides.firstElementChild); // first slide goes to the end
    dots[current].classList.remove('on');
    current = (current + 1) % dots.length;
    dots[current].classList.add('on');
}

document.querySelector('.next').addEventListener('click', next);

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        while (current !== i) next();
    });
});

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
});
});