/* ==========================================================
   GABIEDICION PORTFOLIO
   Version: 1.1
   File: work.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
       PROJECT DATA
    ====================================================== */

    const projects = {

        reels: [

            {
                video: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=reel-02_sxpiq2",
                client: "Reel de Ejemplo",
                type: "Reel · 2026",
                url: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=reel-02_sxpiq2"
            },

            {
                video: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=reel-01_q65q3m4",
                client: "Reel de Ejemplo",
                type: "Reel · 2026",
                url: "https://instagram.com/"
            }

        ],

        motion: [

            {
                video: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=gatito_bl8mxt",
                client: "Motion Graphics",
                type: "After Effects",
                url: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=gatito_hrao9l"
            },

            {
                video: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=port_jilm99",
                client: "Motion Graphics",
                type: "After Effects",
                url: "https://player.cloudinary.com/embed/?cloud_name=p1jvfqwn&public_id=port_jilm99"
            }

        ],

       

    };



    /* ======================================================
       CURRENT PROJECT
    ====================================================== */

    const current = {

        reels: 0,
        motion: 0,
        viral: 0

    };



    /* ======================================================
       UPDATE CARD
    ====================================================== */

    function updateCard(category){

    if(category === "viral"){
        return;
    }

    const card = document.querySelector(`[data-category="${category}"]`);

    if(!card) return;

    const video = card.querySelector("video");
    const client = card.querySelector(".work__client");
    const meta = card.querySelector(".work__meta");
    const link = card.querySelector(".work__overlay a");

    const project = projects[category][current[category]];

    if(!video) return;

    video.classList.add("is-changing");

    setTimeout(()=>{

        video.src = project.video;

        client.textContent = project.client;
        meta.textContent = project.type;

        if(link){
            link.href = project.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        video.load();

        video.play().catch(()=>{});

        video.classList.remove("is-changing");

    },200);

}



    /* ======================================================
       BUTTON EVENTS
    ====================================================== */

    document.querySelectorAll(".work__button").forEach(button=>{

        button.addEventListener("click",()=>{

            const category = button.dataset.category;
            if(category === "viral"){
    return;
}

            const direction = button.dataset.direction;

            if(direction==="next"){

                current[category]++;

                if(current[category]>=projects[category].length){

                    current[category]=0;

                }

            }else{

                current[category]--;

                if(current[category]<0){

                    current[category]=projects[category].length-1;

                }

            }

            updateCard(category);

        });

    });



    /* ======================================================
       INIT
    ====================================================== */

    updateCard("reels");
    updateCard("motion");
    

    /* ======================================================
   SOUND TOGGLE
====================================================== */



/* ======================================================
   VIDEO CONTROLS
====================================================== */

/* ======================================================
   VIDEO CONTROLS
====================================================== */

document.querySelectorAll(".work__video video").forEach(video => {

    video.addEventListener("click", () => {

        if(video.controls){

            video.controls = false;
            video.muted = true;
            video.play();

        }else{

            // Silencia todos los demás videos
            document.querySelectorAll(".work__video video").forEach(v => {

                if(v !== video){

                    v.controls = false;
                    v.muted = true;

                }

            });

            video.controls = true;
            video.muted = false;

        }

    });

});



});
