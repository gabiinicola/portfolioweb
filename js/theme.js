document.addEventListener("DOMContentLoaded",()=>{

    const lightButton=document.getElementById("theme-light");
    const darkButton=document.getElementById("theme-dark");

    const savedTheme=localStorage.getItem("theme") || "light";

    document.documentElement.setAttribute("data-theme",savedTheme);

    if(savedTheme==="dark"){

        darkButton.classList.add("toggle__button--active");
        lightButton.classList.remove("toggle__button--active");

    }

    lightButton.addEventListener("click",()=>{

        document.documentElement.setAttribute("data-theme","light");

        localStorage.setItem("theme","light");

        lightButton.classList.add("toggle__button--active");
        darkButton.classList.remove("toggle__button--active");

    });

    darkButton.addEventListener("click",()=>{

        document.documentElement.setAttribute("data-theme","dark");

        localStorage.setItem("theme","dark");

        darkButton.classList.add("toggle__button--active");
        lightButton.classList.remove("toggle__button--active");

    });

});