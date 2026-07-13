/* ==========================================================
   GABIEDICION PORTFOLIO
   File: tiktok.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".tiktok-slide");

    if(slides.length === 0) return;

    let current = 0;

    const prev = document.querySelector(
        '[data-category="viral"][data-direction="prev"]'
    );

    const next = document.querySelector(
        '[data-category="viral"][data-direction="next"]'
    );

    function showSlide(index){

        slides.forEach(slide=>{

            slide.classList.remove("active");

        });

        slides[index].classList.add("active");

    }

    prev?.addEventListener("click",()=>{

        current--;

        if(current<0){

            current=slides.length-1;

        }

        showSlide(current);

    });

    next?.addEventListener("click",()=>{

        current++;

        if(current>=slides.length){

            current=0;

        }

        showSlide(current);

    });

});