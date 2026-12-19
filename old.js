
const engIn = document.getElementById("engIn");
const espIn = document.getElementById("espIn");
const submitBtn = document.getElementById("submitBtn");
const wiktBtn = document.getElementById("pullWikt");
const engOut = document.getElementById("engOut");
const espOut = document.getElementById("espOut");

async function pullWikt() {
    const keyWord = engIn.value
    const url = `https://en.wiktionary.org/w/api.php?titles=cloud&action=query&prop=extracts&format=json&origin=*`;
    fetch(url)
        .then(response => console.log(response))
        .catch(error => console.log(error));

};

wiktBtn.addEventListener("click", () => {
    console.log(url);
    pullWikt();

});

submitBtn.addEventListener("click", () => {
    const engText = engIn.value;
    const espText = espIn.value;
    engOut.textContent = "en: " + engText;
    espOut.textContent = "es: " + espText;
});

