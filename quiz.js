/* =========================================
   MOYO'S A-LEVEL CHEMISTRY
   QUIZ ENGINE
========================================= */


/* =========================================
   SUPABASE
========================================= */

const SUPABASE_URL =
  
"https://nyaxublavisbkbxcxxqc.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_OiRIQXo8SQjm6ZeT7VXtoA_RqaK2p74";


const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


/* =========================================
   QUIZ SETTINGS
========================================= */

const QUIZ_SETTINGS = {

    topic: "Chemistry Challenge",

    questions: 30,

    duration: 30,

    /*
       CHANGE THIS FOR A NEW QUIZ.

       TOPIC_01
       TOPIC_02
       TOPIC_03
       etc.
    */

    version: "TOPIC_05",

    accessCode: "MOYO102",

    /*
       false = one attempt per browser
       true  = retakes allowed
    */

    allowRetakes: false

};


/* =========================================
   QUESTIONS
========================================= */

/*
   THIS IS THE ONLY QUESTION BANK.

   Edit questions here.

   answer:
   0 = A
   1 = B
   2 = C
   3 = D
   4 = E
*/


const QUESTIONS = [

    {
        question:
            "Which is NOT a characteristic property of acids?",

        options: [
            "Tastes sour",
            "Turns litmus from blue to red",
            "Neutralizes bases",
            "Reacts with metals to yield CO₂ gas"
        ],

        answer: 3
    },


    {
        question:
            "Which is the formula for the hydronium ion?",

        options: [
            "OH⁻",
            "H₂O",
            "H₃O⁺",
            "H₂O⁺"
        ],

        answer: 2
    },


    {
        question:
            "In the reaction H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺, the Brønsted acids are:",

        options: [
            "H₂CO₃ and H₂O",
            "HCO₃⁻ and H₂CO₃",
            "H₂O and H₃O⁺",
            "H₃O⁺ and H₂CO₃"
        ],

        answer: 3
    },


    {
        question:
            "A solution of pH 8 has a hydrogen ion concentration [H⁺] that is 30 times greater than a solution of pH 11.",

        options: [
            "True",
            "False",
            "I don't know"
        ],

        answer: 1
    },


    {
        question:
            "If the pH of pure water is 7.0, what is the hydroxide ion concentration in this solution?",

        options: [
            "1.0 × 10⁻⁷ M",
            "1.0 × 10⁻¹² M",
            "1.0 × 10⁻² M",
            "1.5 × 10⁻⁸ M"
        ],

        answer: 0
    },


    {
        question:
            "Which of these salts will form a basic solution upon dissolving in water?",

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
        question:
            "Which of these salts will form an acidic solution when dissolved in water?",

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
        question:
            "What is the pH of a 0.20 M solution of NH₄Cl? [Kᵦ(NH₃) = 1.8 × 10⁻⁵]",

        options: [
            "3.74",
            "4.98",
            "6.53",
            "9.02",
            "10.25"
        ],

        answer: 1
    },


    {
        question:
            "Which response gives the products of hydrolysis of NH₄Cl?",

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
        question:
            "Which of these substances would be effective in dissolving deposits of hard water (calcium carbonate) built up around your bathroom sink?",

        options: [
            "Ammonia",
            "Bleach (sodium hypochlorite)",
            "Lye (NaOH)",
            "Vinegar (acetic acid)"
        ],

        answer: 3
    },


    {
        question:
            "Which of the following yields a basic solution when dissolved in water?",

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
        question:
            "Which of the following yields an acidic solution when dissolved in water?",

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
        question:
            "Identify the conjugate base of HPO₄²⁻ in the reaction HCO₃⁻ + HPO₄²⁻ ⇌ H₂CO₃ + PO₄³⁻.",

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
        question:
            "Identify the conjugate base of HClO₃ in the reaction HClO₃ + CH₃COO⁻ ⇌ ClO₃⁻ + CH₃COOH.",

        options: [
            "HClO₃",
            "CH₃COO⁻",
            "ClO₃⁻",
            "CH₃COOH"
        ],

        answer: 2
    },


    {
        question:
            "Which one of these statements about strong acids is TRUE?",

        options: [
            "Strong acids are very concentrated",
            "Strong acids produce solutions with higher pH than weak acids",
            "The conjugate base of a strong acid is itself a strong base",
            "Strong acids are 100% ionized in water",
            "All strong acids have H atoms bonded to electronegative oxygen atoms"
        ],

        answer: 3
    },


    {
        question:
            "What is the concentration of H⁺ in a 2.5 M HCl solution?",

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
        question:
            "The OH⁻ concentration in a 1.0 × 10⁻³ M Ba(OH)₂ solution is:",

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
        question:
            "Arrange the acids HOCl, HClO₃ and HClO₂ in order of increasing acid strength.",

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
        question:
            "Three solutions have pH values of 2.0, 4.8 and 5.2. Which is the most acidic?",

        options: [
            "2.0",
            "4.8",
            "5.2",
            "I don't know"
        ],

        answer: 0
    },


    {
        question:
            "What is the chemical formula for nitric acid?",

        options: [
            "HNO₃",
            "HNO₂",
            "H₂SO₃",
            "HCl"
        ],

        answer: 0
    },


    {
        question:
            "What is the chemical formula for phosphoric acid?",

        options: [
            "H₃PO₂",
            "HClO₂",
            "H₃PO₄",
            "H₂SO₄"
        ],

        answer: 2
    },


    {
        question:
            "If the pH of stomach acid is 1.0, what is the hydroxide ion concentration?",

        options: [
            "1.0 × 10⁻⁸ M",
            "1.0 × 10⁻¹³ M",
            "2.4 × 10⁸ M",
            "5.3 × 10⁵ M"
        ],

        answer: 1
    },


    {
        question:
            "Determine the pH of 0.20 M H₂SO₄.",

        options: [
            "0.20",
            "0.80",
            "0.40",
            "0.25"
        ],

        answer: 1
    },


    {
        question:
            "Calculate the pH of a 0.05 M NaOH solution.",

        options: [
            "13.7",
            "12.7",
            "11.7",
            "9.7"
        ],

        answer: 0
    },


    {
        question:
            "Which of these is NOT a type of salt?",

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
        question:
            "A salt of a strong acid and a strong base is usually:",

        options: [
            "Equal to 7",
            "Greater than 7",
            "Less than 7",
            "I don't know"
        ],

        answer: 0
    },


    {
        question:
            "A buffer contains all of these EXCEPT:",

        options: [
            "Weak base and its salt",
            "Strong acid and its salt",
            "Weak acid and its salt",
            "Salt of a weak acid and weak base"
        ],

        answer: 1
    },


    {
        question:
            "What is the color of methyl orange in an acid?",

        options: [
            "Yellow",
            "White",
            "Purple",
            "Red"
        ],

        answer: 3
    },


    {
        question:
            "What is the color of phenolphthalein in a base?",

        options: [
            "Blue",
            "Colourless",
            "Pink or red",
            "Yellow"
        ],

        answer: 2
    },


    {
        question:
            "What is the color of phenolphthalein in an acid?",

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
   DOM ELEMENTS
========================================= */

const accessScreen =
    document.getElementById(
        "access-screen"
    );

const quizScreen =
    document.getElementById(
        "quiz-screen"
    );

const accessForm =
    document.getElementById(
        "access-form"
    );

const studentNameInput =
    document.getElementById(
        "student-name"
    );

const accessCodeInput =
    document.getElementById(
        "access-code"
    );

const accessError =
    document.getElementById(
        "access-error"
    );

const questionText =
    document.getElementById(
        "question-text"
    );

const optionsContainer =
    document.getElementById(
        "options-container"
    );

const currentQuestionElement =
    document.getElementById(
        "current-question"
    );

const totalQuestionElement =
    document.getElementById(
        "total-question"
    );

const questionNumberElement =
    document.getElementById(
        "question-number"
    );

const studentDisplay =
    document.getElementById(
        "student-display"
    );

const progressBar =
    document.getElementById(
        "progress-bar"
    );

const timerElement =
    document.getElementById(
        "timer"
    );

const previousButton =
    document.getElementById(
        "previous-button"
    );

const nextButton =
    document.getElementById(
        "next-button"
    );

const submitContainer =
    document.getElementById(
        "submit-container"
    );

const submitButton =
    document.getElementById(
        "submit-button"
    );

const submitModal =
    document.getElementById(
        "submit-modal"
    );

const cancelSubmit =
    document.getElementById(
        "cancel-submit"
    );

const confirmSubmit =
    document.getElementById(
        "confirm-submit"
    );


/* =========================================
   STATE
========================================= */

let studentName = "";

let currentQuestionIndex = 0;

let selectedAnswers =
    new Array(
        QUESTIONS.length
    ).fill(null);

let timeRemaining =
    QUIZ_SETTINGS.duration * 60;

let timerInterval = null;


/* =========================================
   BROWSER STORAGE KEYS
========================================= */

const BROWSER_ATTEMPT_KEY =
    "moyo_quiz_completed_" +
    QUIZ_SETTINGS.version;


const BROWSER_RESULT_KEY =
    "moyo_quiz_browser_result_" +
    QUIZ_SETTINGS.version;


/* =========================================
   INITIAL SETUP
========================================= */

const accessQuestionCount =
    document.getElementById(
        "access-question-count"
    );


if (accessQuestionCount) {

    accessQuestionCount.textContent =
        QUESTIONS.length;

}


const accessDuration =
    document.getElementById(
        "access-duration"
    );


if (accessDuration) {

    accessDuration.textContent =
        `${QUIZ_SETTINGS.duration} min`;

}


totalQuestionElement.textContent =
    QUESTIONS.length;


/* =========================================
   BROWSER ATTEMPT CHECK
========================================= */

function hasBrowserCompletedQuiz() {

    return (
        localStorage.getItem(
            BROWSER_ATTEMPT_KEY
        ) === "true"
    );

}


/* =========================================
   SAVE BROWSER ATTEMPT
========================================= */

function markBrowserAsCompleted() {

    localStorage.setItem(
        BROWSER_ATTEMPT_KEY,
        "true"
    );

}


/* =========================================
   SAVE BROWSER RESULT
========================================= */

function saveBrowserResult(
    result
) {

    localStorage.setItem(
        BROWSER_RESULT_KEY,
        JSON.stringify(
            result
        )
    );

}


/* =========================================
   GET BROWSER RESULT
========================================= */

function getBrowserResult() {

    const saved =
        localStorage.getItem(
            BROWSER_RESULT_KEY
        );


    if (!saved) {

        return null;

    }


    try {

        return JSON.parse(
            saved
        );

    } catch (error) {

        console.error(
            "Could not read saved result:",
            error
        );

        return null;

    }

}


/* =========================================
   ACCESS FORM
========================================= */

accessForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const name =
            studentNameInput.value.trim();

        const code =
            accessCodeInput.value.trim();


        clearError();


        /* =====================================
           CHECK NAME
        ===================================== */

        if (name.length < 2) {

            showError(
                "Please enter your full name."
            );

            return;

        }


        /* =====================================
           CHECK ACCESS CODE
        ===================================== */

        if (
            code.toUpperCase() !==
            QUIZ_SETTINGS.accessCode.toUpperCase()
        ) {

            showError(
                "Incorrect access code. Please check the code and try again."
            );

            return;

        }


        /* =====================================
           BROWSER ATTEMPT CHECK
        ===================================== */

        if (
            !QUIZ_SETTINGS.allowRetakes &&
            hasBrowserCompletedQuiz()
        ) {

            const savedResult =
                getBrowserResult();


            /*
               The browser has already
               completed this quiz.

               The name entered now does
               NOT matter.
            */

            if (savedResult) {

                sessionStorage.setItem(
                    "moyo_quiz_result",
                    JSON.stringify(
                        savedResult
                    )
                );


                sessionStorage.setItem(
                    "moyo_student_name",
                    savedResult.studentName
                );

            }


            window.location.href =
                "results.html";


            return;

        }


        /* =====================================
           SAVE NAME
        ===================================== */

        studentName =
            name;


        sessionStorage.setItem(
            "moyo_student_name",
            studentName
        );


        /* =====================================
           START QUIZ
        ===================================== */

        startQuiz();

    }
);


/* =========================================
   ERROR FUNCTIONS
========================================= */

function showError(message) {

    accessError.textContent =
        message;

    accessError.classList.add(
        "show"
    );

}


function clearError() {

    accessError.textContent =
        "";

    accessError.classList.remove(
        "show"
    );

}


/* =========================================
   START QUIZ
========================================= */

function startQuiz() {

    accessScreen.classList.remove(
        "active"
    );

    quizScreen.classList.add(
        "active"
    );


    studentDisplay.textContent =
        studentName;


    currentQuestionIndex = 0;


    selectedAnswers =
        new Array(
            QUESTIONS.length
        ).fill(null);


    timeRemaining =
        QUIZ_SETTINGS.duration *
        60;


    startTimer();

    renderQuestion();

}


/* =========================================
   RENDER QUESTION
========================================= */

function renderQuestion() {

    const question =
        QUESTIONS[
            currentQuestionIndex
        ];


    const questionNumber =
        currentQuestionIndex + 1;


    currentQuestionElement.textContent =
        questionNumber;


    questionNumberElement.textContent =
        `QUESTION ${String(
            questionNumber
        ).padStart(
            2,
            "0"
        )}`;


    questionText.textContent =
        question.question;


    optionsContainer.innerHTML =
        "";


    question.options.forEach(
        function (
            option,
            index
        ) {

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.className =
                "option";


            if (
                selectedAnswers[
                    currentQuestionIndex
                ] === index
            ) {

                button.classList.add(
                    "selected"
                );

            }


            const letter =
                document.createElement(
                    "span"
                );


            letter.className =
                "option-letter";


            letter.textContent =
                String.fromCharCode(
                    65 + index
                );


            const text =
                document.createElement(
                    "span"
                );


            text.className =
                "option-text";


            text.textContent =
                option;


            button.appendChild(
                letter
            );

            button.appendChild(
                text
            );


            button.addEventListener(
                "click",
                function () {

                    selectAnswer(
                        index
                    );

                }
            );


            optionsContainer.appendChild(
                button
            );

        }
    );


    const progress =
        (
            (
                currentQuestionIndex +
                1
            ) /
            QUESTIONS.length
        ) * 100;


    progressBar.style.width =
        `${progress}%`;


    previousButton.disabled =
        currentQuestionIndex === 0;


    if (
        currentQuestionIndex ===
        QUESTIONS.length - 1
    ) {

        nextButton.textContent =
            "Finish →";

        submitContainer.classList.add(
            "show"
        );

    } else {

        nextButton.textContent =
            "Next →";

        submitContainer.classList.remove(
            "show"
        );

    }

}


/* =========================================
   SELECT ANSWER
========================================= */

function selectAnswer(index) {

    selectedAnswers[
        currentQuestionIndex
    ] = index;


    renderQuestion();

}


/* =========================================
   NEXT
========================================= */

nextButton.addEventListener(
    "click",
    function () {

        if (
            currentQuestionIndex <
            QUESTIONS.length - 1
        ) {

            currentQuestionIndex++;

            renderQuestion();


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        } else {

            openSubmitModal();

        }

    }
);


/* =========================================
   PREVIOUS
========================================= */

previousButton.addEventListener(
    "click",
    function () {

        if (
            currentQuestionIndex > 0
        ) {

            currentQuestionIndex--;

            renderQuestion();


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    }
);


/* =========================================
   TIMER
========================================= */

function startTimer() {

    clearInterval(
        timerInterval
    );


    updateTimer();


    timerInterval =
        setInterval(
            function () {

                timeRemaining--;

                updateTimer();


                if (
                    timeRemaining <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );

                    submitQuiz();

                }

            },
            1000
        );

}


/* =========================================
   UPDATE TIMER
========================================= */

function updateTimer() {

    const minutes =
        Math.floor(
            timeRemaining / 60
        );


    const seconds =
        timeRemaining % 60;


    timerElement.textContent =
        `${String(
            minutes
        ).padStart(
            2,
            "0"
        )}:${String(
            seconds
        ).padStart(
            2,
            "0"
        )}`;


    if (
        timeRemaining <= 300
    ) {

        timerElement.classList.add(
            "warning"
        );

    } else {

        timerElement.classList.remove(
            "warning"
        );

    }

}


/* =========================================
   SUBMIT MODAL
========================================= */

submitButton.addEventListener(
    "click",
    openSubmitModal
);


function openSubmitModal() {

    submitModal.classList.add(
        "show"
    );

}


cancelSubmit.addEventListener(
    "click",
    function () {

        submitModal.classList.remove(
            "show"
        );

    }
);


confirmSubmit.addEventListener(
    "click",
    function () {

        submitQuiz();

    }
);


/* =========================================
   SUBMIT QUIZ
========================================= */

async function submitQuiz() {

    clearInterval(
        timerInterval
    );


    submitModal.classList.remove(
        "show"
    );


    /*
       Prevent accidental double submission.
    */

    confirmSubmit.disabled = true;


    /* =====================================
       CALCULATE SCORE
    ===================================== */

    let score = 0;


    QUESTIONS.forEach(
        function (
            question,
            index
        ) {

            if (
                selectedAnswers[index] ===
                question.answer
            ) {

                score++;

            }

        }
    );


    /* =====================================
       PERCENTAGE
    ===================================== */

    const percentage =
        Math.round(
            (
                score /
                QUESTIONS.length
            ) * 100
        );


    /* =====================================
       SAVE QUESTIONS FOR RESULTS
    ===================================== */

    const resultQuestions =
        QUESTIONS.map(
            function (question) {

                return {

                    question:
                        question.question,

                    options:
                        [...question.options],

                    answer:
                        question.answer

                };

            }
        );


    /* =====================================
       CREATE RESULT
    ===================================== */

    const result = {

        studentName:
            studentName,

        score:
            score,

        total:
            QUESTIONS.length,

        percentage:
            percentage,

        answers:
            [...selectedAnswers],

        questions:
            resultQuestions,

        quizVersion:
            QUIZ_SETTINGS.version,

        submittedAt:
            new Date().toISOString()

    };


    /* =====================================
       SAVE RESULT LOCALLY
    ===================================== */

    /*
       VERY IMPORTANT:

       We save the result AND lock the
       browser BEFORE contacting Supabase.

       Therefore Supabase cannot prevent
       the student from seeing results.
    */

    if (
        !QUIZ_SETTINGS.allowRetakes
    ) {

        markBrowserAsCompleted();

        saveBrowserResult(
            result
        );

    }


    sessionStorage.setItem(
        "moyo_quiz_result",
        JSON.stringify(
            result
        )
    );


    /* =====================================
       SAVE TO SUPABASE
    ===================================== */

    const studentKey =
        studentName
            .trim()
            .toLowerCase()
            .replace(
                /\s+/g,
                " "
            );


    let supabaseError = null;


    try {

        const response =
            await Promise.race([

                supabaseClient
                    .from("quiz_results")
                    .insert({

                        student_name:
                            studentName,

                        student_key:
                            studentKey,

                        score:
                            score,

                        total_questions:
                            QUESTIONS.length,

                        percentage:
                            percentage,

                        quiz_version:
                            QUIZ_SETTINGS.version

                    }),

                new Promise(
                    function (resolve) {

                        setTimeout(
                            function () {

                                resolve({

                                    error: {
                                        message:
                                            "Supabase request timed out."

                                    }

                                });

                            },
                            8000
                        );

                    }
                )

            ]);


        supabaseError =
            response.error || null;


    } catch (error) {

        supabaseError =
            error;

    }


    /* =====================================
       LOG SUPABASE ERROR
    ===================================== */

    if (supabaseError) {

        console.error(
            "Supabase submission error:",
            supabaseError
        );

    }


    /* =====================================
       ALWAYS GO TO RESULTS
    ===================================== */

    /*
       The result is already safely stored
       locally and in sessionStorage.

       Supabase success/failure must not
       trap the student on the quiz page.
    */

    window.location.href =
        "results.html";

}