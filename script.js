const header = document.getElementById('header');
let headerScroll = () => {
    this.scrollY >= 50 ? header.classList.add('scroll') : header.classList.remove('scroll');
}
window.addEventListener("scroll", headerScroll);

///////////////////////////////////////////////////////
let counterDeliver = 0;
let counterClient = 0;
let counterDecore = 0;
let counterFlower = 0;

let delviry = document.querySelector(".loading-bar-delivery");
let client = document.querySelector(".loading-bar-clients");
let decore = document.querySelector(".loading-bar-decore");
let flower = document.querySelector(".loading-bar-flower");


let percentDelivery = document.getElementById("percent-delivery");
let percentClient = document.getElementById("percent-client");
let percentDecore = document.getElementById("percent-decore");
let percentFlower = document.getElementById("percent-flower");


function updateBar() {
    let anyRunning = false;

    if (counterDeliver <= 95) {
        counterDeliver++;
        delviry.style.width = counterDeliver + "%";
        percentDelivery.textContent = counterDeliver + "%";
        percentDelivery.style.right = (100 - counterDeliver) + "%";
        anyRunning = true;
    }

    if (counterClient <= 86) {
        counterClient++;
        client.style.width = counterClient + "%";
        percentClient.textContent = counterClient + "%";
        percentClient.style.right = (100 - counterClient) + "%";
        anyRunning = true;
    }

    if (counterDecore <= 90) {
        counterDecore++;
        decore.style.width = counterDecore + "%";
        percentDecore.textContent = counterDecore + "%";
        percentDecore.style.right = (100 - counterDecore) + "%";
        anyRunning = true;
    }

    if (counterFlower <= 82) {
        counterFlower++;
        flower.style.width = counterFlower + "%";
        percentFlower.textContent = counterFlower + "%";
        percentFlower.style.right = (100 - counterFlower) + "%";
        anyRunning = true;
    }

    // Keep calling updateBar until all are done
    if (anyRunning) {
        setTimeout(updateBar, 20);
    }
}


const section = document.getElementById("proprities-container");
let started = false;

const observer = new IntersectionObserver(
    entries => {
        if (entries[0].isIntersecting && !started) {
            started = true;
            updateBar();
            observer.unobserve(section); // stop watching after trigger
        }
    },
    {
        threshold: 0.5, // Trigger when 50% of the section is visible
    }
);

observer.observe(section);
