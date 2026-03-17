document.addEventListener('DOMContentLoaded', () => {

    const cardWrapper = document.getElementById('card-wrapper');
    const cardContainer = document.querySelector('.card-container');
    const container = document.querySelector('.container');

    const inputNumber = document.getElementById('input-number');
    const inputName = document.getElementById('input-name');
    const inputMonth = document.getElementById('input-month');
    const inputYear = document.getElementById('input-year');
    const inputCVV = document.getElementById('input-cvv');

    const displayNumber = document.getElementById('display-number');
    const displayName = document.getElementById('display-name');
    const displayDate = document.getElementById('display-date');
    const displayCVV = document.getElementById('display-cvv');
    const displaySignature = document.getElementById('display-signature');

    // =====================
    // 🔁 FLIP (YA FUNCIONA)
    // =====================
    inputCVV.addEventListener('focus', () => {
        cardWrapper.classList.add('flip');
    });

    inputCVV.addEventListener('blur', () => {
        cardWrapper.classList.remove('flip');
    });

    // =====================
    // 💳 INPUTS
    // =====================

    inputNumber.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formatted = '';

        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += ' ';
            formatted += value[i];
        }

        e.target.value = formatted;
        displayNumber.innerText = formatted || "#### #### #### ####";
    });

    inputName.addEventListener('input', (e) => {
        let value = e.target.value;
        displayName.innerText = value || "FULL NAME";
        displaySignature.innerText = value;
    });

    const updateDate = () => {
        const month = inputMonth.value || "MM";
        const year = inputYear.value || "YY";
        displayDate.innerText = `${month}/${year}`;
    };

    inputMonth.addEventListener('change', updateDate);
    inputYear.addEventListener('change', updateDate);

    inputCVV.addEventListener('input', (e) => {
        displayCVV.innerText = e.target.value;
    });


    document.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 25;
        const y = (window.innerHeight / 2 - e.clientY) / 25;

        // 👉 contenedor general
        container.style.transform =
            `rotateY(${x}deg) rotateX(${y}deg)`;

        // 👉 tarjeta (NO rompe flip)
        cardContainer.style.transform =
            `rotateY(${x}deg) rotateX(${y}deg)`;

        // 👉 fondo
        document.body.style.backgroundPosition =
            `${50 + e.clientX / 50}% ${50 + e.clientY / 50}%`;
    });

});