const questionElement = document.getElementById('question');
const quizButtons = document.querySelectorAll('.quiz-buttons');
const resultsElement = document.getElementById('results');
const nextQuestionButton = document.getElementById('nextQuestion');
const displayCorrect = document.getElementById('displayCorrect');
const displayIncorrect = document.getElementById('displayIncorrect');



const quizData = [
    {
        question: "What is the capital of Missouri?",
        options: ["Jefferson City", "St.Louis", "Kansas City", "St.Peters",],
        answer: 0
    },
    {
        question: "What is the tallest mountain in the world?",
        options: ["Mount Fuji", "Mount Kilimanjaro", "Mount Everest", "Mount McKinley"],
        answer: 2
    },
    {
        question: "Who plays Bob Harris in the film 'Lost in Translation'?",
        options: ["Samuel L. Jackson", "Bill Murray", "Tom Hanks", "Brad Pitt"],
        answer: 1
    },
    {
        question: "What color pill does Neo take in 'The Matrix'?",
        options: ["Red", "Green", "Blue", "White"],
        answer: 0
    },
    {
        question: "Which mammal lays eggs?",
        options: ["Kangaroo", "Whale", "Echidna", "Sloth"],
        answer: 2
    }
]


currentQuestionIndex = 0;
score = 0;



function showQuestion () {
    if (currentQuestionIndex < quizData.length) {
        
        displayCorrect.innerText = "";
        displayIncorrect.innerText = "";
        let currentQuestion = quizData[currentQuestionIndex];
        questionElement.innerText = currentQuestion.question;
        quizButtons.forEach((button, i) => {
            button.innerText = currentQuestion.options[i];
            button.disabled = false;
        })
    } else {
         showResults();
         restartGame();
    
}
}



function showResults () {
resultsElement.innerHTML = `Game Over! Your score is ${score}`
}

function restartGame () {
    
    nextQuestionButton.innerText = "Restart";
    nextQuestionButton.addEventListener('click', () => {
        currentQuestionIndex=0;
        score =0;
        nextQuestionButton.innerText = "Next Question";
        showQuestion();
    })
}


function disableButtons () {
   const quizOptionsButtons = document.querySelectorAll('.quiz-buttons');
   quizOptionsButtons.forEach(button => {
        button.disabled = true;
   })
    }


showQuestion();


    quizButtons.forEach(button => {
        button.addEventListener('click', checkAnswer);
    })


function checkAnswer (event) {
    let selectedButton = event.target;
    selectedButtonIndex = Array.from(quizButtons).indexOf(selectedButton)
    
    if (selectedButtonIndex === quizData[currentQuestionIndex].answer) {
        selectedButton.style.background = "green";
        displayCorrect.innerText = "Correct!"
        score++;
    } else {
        selectedButton.style.background = "red";
        displayIncorrect.innerText = "Incorrect!"
    }
    disableButtons();
    
    nextQuestionButton.addEventListener('click', () => {showQuestion();
     selectedButton.style.background = "";});
    currentQuestionIndex++;
}



function restartGame () {
    nextQuestionButton.innerText = "Restart";
    nextQuestionButton.addEventListener('click', () => {
        location.reload();
    })
}







