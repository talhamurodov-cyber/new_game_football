
const searchInput = document.querySelector("#searchInput");
const kinoBoxlar = document.querySelectorAll(".kino-box");
const noResults = document.querySelector("#noResults");

searchInput.addEventListener("input", function () {

    const qidiruv = searchInput.value
        .toLowerCase()
        .trim();

    let topildi = 0;

    kinoBoxlar.forEach(function (box) {

        const kinoNomi = box.querySelector("h3").textContent
            .toLowerCase()
            .trim();

        if (kinoNomi.includes(qidiruv)) {
            box.style.display = "";
            topildi++;
        } else {
            box.style.display = "none";
        }

    });

    if (topildi === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

});


