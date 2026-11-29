/* =========================================
   MOYO'S A-LEVEL CHEMISTRY
   Homepage
========================================= */


/* QUIZ SETTINGS */

const QUIZ_SETTINGS = {
    topic: "Chemistry Challenge",
    questions: 30,
    duration: 30,

    // Change this whenever you create a completely new quiz.
    version: "TOPIC_03",

    // Change this when you want a new access code.
    accessCode: "MOYO102"
};


/* =========================================
   QUESTION BANK
========================================= */

const questions = [

    {
        question: "Which is NOT a characteristic property of acids?",
        options: [
            "Tastes sour",
            "Turns litmus from blue to red",
            "Neutralizes base",
            "Reacts with metals to yield CO₂ gas"
        ],
        answer: 3
    },

    {
        question: "Which is the formula for the hydronium ion?",
        options: [
            "OH⁻",
            "H₂O",
            "H₃O⁺",
            "H₂O⁺"
        ],
        answer: 2
    },

    {
        question: "In the reaction H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺, the Brønsted acids are:",
        options: [
            "H₂CO₃ and H₂O",
            "HCO₃⁻ and H₂CO₃",
            "H₂O and H₃O⁺",
            "H₃O⁺ and H₂CO₃"
        ],
        answer: 3
    },

    {
        question: "A solution of pH 8 has a hydrogen ion concentration [H⁺] that is 30 times greater than a solution of pH 11.",
        options: [
            "True",
            "False",
            "Cannot be determined",
            "I don't know"
        ],
        answer: 1
    },

    {
        question: "If the pH of pure water is 7.0, what is the hydroxide ion concentration in this solution?",
        options: [
            "1.0 × 10⁻⁷ M",
            "1.0 × 10⁻¹² M",
            "1.0 × 10⁻² M",
            "1.5 × 10⁻⁸ M"
        ],
        answer: 0
    },

    {
        question: "Which of these salts will form a basic solution upon dissolving in water?",
        options: [
            "NaCl",
            "NaNO₂",
            "NH₄NO₃",
            "KBr",
            "AlCl₃"
        ],
        answer: 1
    },

    {
        question: "Which of these salts will form an acidic solution when dissolved in water?",
        options: [
            "LiBr",
            "NaF",
            "NH₄Br",
            "KOH",
            "NaCN"
        ],
        answer: 2
    },

    {
        question: "What is the pH of a 0.20 M solution of NH₄Cl? [Kb(NH₃) = 1.8 × 10⁻⁵]",
        options: [
            "3.74",
            "4.98",
            "6.53",
            "9.02",
            "10.25"
        ],
        answer: 3
    },

    {
        question: "Which response gives the products of hydrolysis of NH₄Cl?",
        options: [
            "NH₄⁺ + HCl",
            "NH₃ + H⁺",
            "NH₄OH + HCl",
            "No hydrolysis",
            "NH₃ + OH⁻ + HCl"
        ],
        answer: 1
    },

    {
        question: "Which of these substances would be effective in dissolving deposits of hard water (calcium carbonate) built up around your bathroom sink?",
        options: [
            "Ammonia",
            "Bleach (sodium hypochlorite)",
            "Lye (NaOH)",
            "Vinegar (acetic acid)"
        ],
        answer: 3
    },

    {
        question: "Which of the following yields a basic solution when dissolved in water?",
        options: [
            "NO₂",
            "SO₂",
            "NaCl",
            "K₂O",
            "P₄O₁₀"
        ],
        answer: 3
    },

    {
        question: "Which of the following yields an acidic solution when dissolved in water?",
        options: [
            "NO₂",
            "LiOH",
            "K₂O",
            "NaCl",
            "Ca(OH)₂"
        ],
        answer: 0
    },

    {
        question: "Identify the conjugate base of HPO₄²⁻ in the reaction HCO₃⁻ + HPO₄²⁻ ⇌ H₂CO₃ + PO₄³⁻.",
        options: [
            "H₂O",
            "HCO₃⁻",
            "H₂CO₃",
            "PO₄³⁻",
            "None of these"
        ],
        answer: 3
    },

    {
        question: "Identify the conjugate base of HClO₃ in the reaction HClO₃ + CH₃COO⁻ ⇌ ClO₃⁻ + CH₃COOH.",
        options: [
            "HClO₃",
            "CH₃COO⁻",
            "ClO₃⁻",
            "CH₃COOH",
            "H⁺"
        ],
        answer: 2
    },

    {
        question: "Which one of these statements about strong acids is true?",
        options: [
            "Strong acids are very concentrated.",
            "Strong acids produce solutions with higher pH than weak acids.",
            "The conjugate base of a strong acid is itself a strong base.",
            "Strong acids are 100% ionized in water.",
            "All strong acids have H atoms bonded to electronegative oxygen atoms."
        ],
        answer: 3
    },

    {
        question: "What is the concentration of H⁺ in a 2.5 M HCl solution?",
        options: [
            "0 M",
            "1.3 M",
            "2.5 M",
            "5.0 M",
            "10.0 M"
        ],
        answer: 2
    },

    {
        question: "The OH⁻ concentration in a 1.0 × 10⁻³ M Ba(OH)₂ solution is:",
        options: [
            "0.50 × 10⁻³ M",
            "1.0 × 10⁻³ M",
            "2.0 × 10⁻³ M",
            "1.0 × 10⁻² M",
            "0.020 M"
        ],
        answer: 2
    },

    {
        question: "Arrange the acids HOCl, HClO₃, and HClO₂ in order of increasing acid strength.",
        options: [
            "HOCl < HClO₃ < HClO₂",
            "HOCl < HClO₂ < HClO₃",
            "HClO₂ < HOCl < HClO₃",
            "HClO₃ < HOCl < HClO₂",
            "HClO₃ < HClO₂ < HOCl"
        ],
        answer: 1
    },

    {
        question: "Three solutions have pH values of 2.0, 4.8, and 5.2. Which is the most acidic?",
        options: [
            "2.0",
            "4.8",
            "5.2",
            "I don't know"
        ],
        answer: 0
    },

    {
        question: "Write the chemical formula for nitric acid.",
        options: [
            "HNO₃",
            "HNO₂",
            "H₂SO₃",
            "HCl"
        ],
        answer: 0
    },

    {
        question: "Write the chemical formula for phosphoric acid.",
        options: [
            "H₃PO₂",
            "HClO₂",
            "H₃PO₄",
            "H₂SO₄"
        ],
        answer: 2
    },

    {
        question: "If the pH of stomach acid is 1.0, what is the hydroxide ion concentration?",
        options: [
            "1.0 × 10⁻⁸ M",
            "1.0 × 10⁻¹³ M",
            "2.4 × 10⁸ M",
            "5.3 × 10⁵ M"
        ],
        answer: 1
    },

    {
        question: "Determine the pH of a 0.20 M H₂SO₄ solution.",
        options: [
            "0.20",
            "0.80",
            "0.40",
            "0.25"
        ],
        answer: 2
    },

    {
        question: "Calculate the pH of a 0.05 M NaOH solution.",
        options: [
            "13.7",
            "12.7",
            "11.7",
            "9.7"
        ],
        answer: 0
    },

    {
        question: "Which of these is NOT a type of salt?",
        options: [
            "Double complex salt",
            "Acid salt",
            "Normal salt",
            "Double salt",
            "Complex salt"
        ],
        answer: 0
    },

    {
        question: "A salt of a strong acid and a strong base is usually:",
        options: [
            "Equal to 7",
            "Greater than 7",
            "Less than 7",
            "I don't know"
        ],
        answer: 0
    },

    {
        question: "A buffer contains all of these EXCEPT:",
        options: [
            "Weak base and its salt",
            "Strong acid and its salt",
            "Weak acid and its salt",
            "Salt of a weak acid and weak base"
        ],
        answer: 1
    },

    {
        question: "The color of methyl orange in an acid is:",
        options: [
            "Yellow",
            "White",
            "Purple",
            "Red"
        ],
        answer: 3
    },

    {
        question: "The color of phenolphthalein in a base is:",
        options: [
            "Blue",
            "Colourless",
            "Pink or red",
            "Yellow"
        ],
        answer: 2
    },

    {
        question: "The color of phenolphthalein in an acid is:",
        options: [
            "Blue",
            "Colourless",
            "Pink or red",
            "Yellow"
        ],
        answer: 1
    }

];


/* =========================================
   UPDATE QUIZ INFORMATION
========================================= */

const questionCount = document.getElementById("question-count");
const quizDuration = document.getElementById("quiz-duration");

if (questionCount) {
    questionCount.textContent = QUIZ_SETTINGS.questions;
}

if (quizDuration) {
    quizDuration.textContent = `${QUIZ_SETTINGS.duration} min`;
}


/* =========================================
   SCIENTIST QUOTES
========================================= */

const scientistQuotes = [
    {
        quote: "The important thing is to never stop questioning.",
        name: "Albert Einstein"
    },

    {
        quote: "Nothing in life is to be feared, it is only to be understood.",
        name: "Marie Curie"
    },

    {
        quote: "Science is the knowledge of consequences, and dependence of one fact upon another.",
        name: "Thomas Hobbes"
    },

    {
        quote: "The science of today is the technology of tomorrow.",
        name: "Edward Teller"
    },

    {
        quote: "Somewhere, something incredible is waiting to be known.",
        name: "Carl Sagan"
    },

    {
        quote: "The true laboratory is the mind, where behind illusions we uncover the laws of truth.",
        name: "Jagadish Chandra Bose"
    }
];


const quoteElement = document.getElementById("scientist-quote");
const nameElement = document.getElementById("scientist-name");
const dots = document.querySelectorAll(".quote-dots span");

let currentQuote = 0;


/* SHOW QUOTE */

function showQuote(index) {

    if (!quoteElement || !nameElement) {
        return;
    }

    quoteElement.style.opacity = "0";
    nameElement.style.opacity = "0";

    setTimeout(() => {

        quoteElement.textContent =
            scientistQuotes[index].quote;

        nameElement.textContent =
            `— ${scientistQuotes[index].name}`;

        quoteElement.style.opacity = "1";
        nameElement.style.opacity = "1";

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });

    }, 250);
}


/* CHANGE QUOTE EVERY 6 SECONDS */

setInterval(() => {

    currentQuote++;

    if (currentQuote >= scientistQuotes.length) {
        currentQuote = 0;
    }

    showQuote(currentQuote);

}, 6000);


/* INITIAL QUOTE */

showQuote(currentQuote);