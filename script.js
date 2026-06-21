const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".nextBtn");

let current = 0;

nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        pages[current].classList.remove("active");

        current++;

        if(current < pages.length){
            pages[current].classList.add("active");
        }

    });
});

const noBtn = document.getElementById("noBtn");

if(noBtn){

    noBtn.addEventListener("mouseover", () => {

        noBtn.style.position = "absolute";

        noBtn.style.left =
            Math.random() * 80 + "%";

        noBtn.style.top =
            Math.random() * 80 + "%";

    });

}

const yesBtn = document.getElementById("yesBtn");

if(yesBtn){

    yesBtn.addEventListener("click", () => {

        document.getElementById("loveMessage").innerHTML =
        `
        💖💖💖
        <br>
        YAY STAR!!!
        <br>
        Minecraft Date Unlocked ⛏️💕
        <br>
        I LOVE YOU ❤️
        `;

        for(let i=0;i<100;i++){

            let heart =
            document.createElement("div");

            heart.innerHTML = "💖";

            heart.style.position="fixed";
            heart.style.left=
                Math.random()*100+"vw";

            heart.style.top=
                Math.random()*100+"vh";

            heart.style.fontSize=
                (20+Math.random()*40)+"px";

            document.body.appendChild(heart);

        }

    });

}