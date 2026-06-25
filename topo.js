// Quiz variabelen
const vraagTekst = document.getElementById("question");
const knopA = document.getElementById("antwoordA");
const knopB = document.getElementById("antwoordB");
const knopC = document.getElementById("antwoordC");
const knopD = document.getElementById("antwoordD");
const feedback = document.getElementById("feedback");
const vijftigVijftigKnop = document.getElementById("fiftyFifty");
const volgendeKnop = document.getElementById("volgendeKnop");
const scoreElement = document.querySelector('.score');

const puntenGoed = 10;
const puntenFout = 5;

// Vragen
const vragen = [
    { vraag: "Wat is de hoofdstad van Nederland?", A: "Amsterdam", B: "Rotterdam", C: "Den Haag", D: "Utrecht", goed: "A" },
    { vraag: "Welke rivier stroomt door Parijs?", A: "Theems", B: "Rijn", C: "Seine", D: "Donau", goed: "C" },
    { vraag: "In welk land ligt Barcelona?", A: "Italië", B: "Frankrijk", C: "Spanje", D: "Portugal", goed: "C" },
    { vraag: "Welke berg is de hoogste ter wereld?", A: "K2", B: "Mount Everest", C: "Matterhorn", D: "Kilimanjaro", goed: "B" },
    { vraag: "Wat is de hoofdstad van Japan?", A: "Seoul", B: "Beijing", C: "Tokyo", D: "Bangkok", goed: "C" },
    { vraag: "Door welke stad stroomt de Theems?", A: "Parijs", B: "Berlijn", C: "Londen", D: "Rome", goed: "C" },
    { vraag: "Welk land heeft de vorm van een laars?", A: "Griekenland", B: "Italië", C: "Spanje", D: "Frankrijk", goed: "B" },
    { vraag: "Wat is de grootste oceaan ter wereld?", A: "Atlantische Oceaan", B: "Indische Oceaan", C: "Stille Oceaan", D: "Noordelijke IJszee", goed: "C" },
    { vraag: "In welke stad staat de Eiffeltoren?", A: "Londen", B: "Berlijn", C: "Parijs", D: "Brussel", goed: "C" },
    { vraag: "Welk continent is het grootste?", A: "Afrika", B: "Noord-Amerika", C: "Europa", D: "Azië", goed: "D" },
    { vraag: "Wat is de hoofdstad van Australië?", A: "Sydney", B: "Melbourne", C: "Canberra", D: "Perth", goed: "C" },
    { vraag: "Door welk land stroomt de Nijl niet?", A: "Egypte", B: "Soedan", C: "Ethiopië", D: "Zuid-Afrika", goed: "D" },
    { vraag: "Welk land ligt ten noorden van Duitsland?", A: "België", B: "Nederland", C: "Denemarken", D: "Oostenrijk", goed: "C" },
    { vraag: "Wat is de hoofdstad van Canada?", A: "Toronto", B: "Vancouver", C: "Montreal", D: "Ottawa", goed: "D" },
    { vraag: "In welke stad staat het Vrijheidsbeeld?", A: "Los Angeles", B: "Washington D.C.", C: "New York", D: "Chicago", goed: "C" },
    { vraag: "Welk land heeft de meeste inwoners?", A: "India", B: "Verenigde Staten", C: "China", D: "Rusland", goed: "A" },
    { vraag: "Wat is de langste rivier van Europa?", A: "Donau", B: "Rijn", C: "Wolga", D: "Theems", goed: "C" },
    { vraag: "In welk land ligt de Kilimanjaro?", A: "Kenia", B: "Tanzania", C: "Oeganda", D: "Ethiopië", goed: "B" },
    { vraag: "Wat is de hoofdstad van Brazilië?", A: "Rio de Janeiro", B: "São Paulo", C: "Brasília", D: "Salvador", goed: "C" },
    { vraag: "Welk land heeft de meeste tijdzones?", A: "Rusland", B: "Verenigde Staten", C: "China", D: "Frankrijk", goed: "D" }
];

// Vragen mixen
function mixVragen(vragenLijst) {
    for (let i = vragenLijst.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [vragenLijst[i], vragenLijst[j]] = [vragenLijst[j], vragenLijst[i]];
    }
    return vragenLijst;
}

const gehusseldeVragen = mixVragen([...vragen]);

let huidigeVraagIndex = 0;
let vijftigVijftigGebruikt = false;
let score = 0;
let antwoordGegeven = false;
let fouteAntwoorden = 0;

function updateScore() {
    scoreElement.textContent = `Score: ${score}`;
}

function toonVraag() {
    const vraag = gehusseldeVragen[huidigeVraagIndex];
    vraagTekst.textContent = `${huidigeVraagIndex + 1}. ${vraag.vraag}`;
    knopA.textContent = vraag.A;
    knopB.textContent = vraag.B;
    knopC.textContent = vraag.C;
    knopD.textContent = vraag.D;

    vijftigVijftigGebruikt = false;
    vijftigVijftigKnop.disabled = false;
    antwoordGegeven = false;

    [knopA, knopB, knopC, knopD].forEach(knop => {
        knop.style.display = "block";
        knop.disabled = false;
        knop.style.background = "#f8f9fa";
        knop.style.borderColor = "#e9ecef";
        knop.style.color = "#333";
    });

    volgendeKnop.style.display = "none";
    feedback.textContent = "";
    updateScore();
}

function checkAntwoord(gekozenLetter) {
    if (antwoordGegeven) return;
    antwoordGegeven = true;

    const vraag = gehusseldeVragen[huidigeVraagIndex];
    const gekozenKnop = document.getElementById(`antwoord${gekozenLetter}`);
    const goedeKnop = document.getElementById(`antwoord${vraag.goed}`);

    [knopA, knopB, knopC, knopD].forEach(knop => knop.disabled = true);

    if (gekozenLetter === vraag.goed) {
        score += puntenGoed;
        gekozenKnop.style.background = "#4CAF50";
        gekozenKnop.style.borderColor = "#45a049";
        gekozenKnop.style.color = "white";
        feedback.textContent = `Goed! +${puntenGoed} punten`;
        feedback.style.color = "#000000ff";
    } else {
        score -= puntenFout;
        if (score < 0) score = 0;
        fouteAntwoorden++;
        
        gekozenKnop.style.background = "#f44336";
        gekozenKnop.style.borderColor = "#da190b";
        gekozenKnop.style.color = "white";
        goedeKnop.style.background = "#4CAF50";
        goedeKnop.style.borderColor = "#45a049";
        goedeKnop.style.color = "white";
        feedback.textContent = `Fout! -${puntenFout} punten`;
        feedback.style.color = "#000000ff";
    }

    volgendeKnop.style.display = "inline-block";
    updateScore();
}

function volgendeVraag() {
    huidigeVraagIndex++;
    if (huidigeVraagIndex < gehusseldeVragen.length) {
        toonVraag();
    } else {
        toonEindScherm();
    }
}

function startQuizOpnieuw() {
    // Reset alle variabelen
    huidigeVraagIndex = 0;
    vijftigVijftigGebruikt = false;
    score = 0;
    antwoordGegeven = false;
    fouteAntwoorden = 0;
    
    // Nieuwe willekeurige volgorde
    const nieuweGehusseldeVragen = mixVragen([...vragen]);
    gehusseldeVragen.length = 0;
    gehusseldeVragen.push(...nieuweGehusseldeVragen);
    
    // Herlaad de pagina om terug te gaan naar quiz scherm
    location.reload();
}

function toonEindScherm() {
    const maxPunten = gehusseldeVragen.length * puntenGoed;
    const percentage = (score / maxPunten * 100).toFixed(1);
    
    // Verbeterde berekening voor vragen goed
    let vragenGoed = Math.round(score / puntenGoed);
    if (vragenGoed < 0) {
        vragenGoed = 0;
    }
}

vijftigVijftigKnop.addEventListener("click", function() {
    if (vijftigVijftigGebruikt || antwoordGegeven) return;
    vijftigVijftigGebruikt = true;
    vijftigVijftigKnop.disabled = true;

    const vraag = gehusseldeVragen[huidigeVraagIndex];
    let verborgen = 0;
    
    ["A", "B", "C", "D"].forEach(letter => {
        if (vraag.goed !== letter && verborgen < 2) {
            document.getElementById(`antwoord${letter}`).style.display = "none";
            verborgen++;
        }
    });
});

knopA.addEventListener("click", () => checkAntwoord("A"));
knopB.addEventListener("click", () => checkAntwoord("B"));
knopC.addEventListener("click", () => checkAntwoord("C"));
knopD.addEventListener("click", () => checkAntwoord("D"));
volgendeKnop.addEventListener("click", volgendeVraag);

toonVraag();

function userName() {
  let naamInvoer = "";

  // Blijf vragen totdat de gebruiker iets invult
  while (!naamInvoer) {
    naamInvoer = prompt("Wat is uw naam?");
  }

  const naamElement = document.querySelector("#naamGebruiker");
  naamElement.textContent = " " + naamInvoer + "";
}

// Voer de functie uit zodra de pagina geladen is
window.addEventListener("load", userName);