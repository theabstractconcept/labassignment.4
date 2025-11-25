// Array of quiz questions
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "What is the chemical symbol for water?",
        answer: "h2o"
    },
    {
        question: "Who wrote 'Hamlet'?",
        answer: "shakespeare"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // score initialization

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer) {
            userAnswer = userAnswer.toLowerCase().trim(); // normalize input
        } else {
            userAnswer = ""; // empty fallback
        }

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! 🎉");
        } else {
            alert(`Incorrect! The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    alert(`Quiz finished! You scored ${score} out of ${quizQuestions.length}.`);
}

// Run this in the browser console:
// runQuiz();
