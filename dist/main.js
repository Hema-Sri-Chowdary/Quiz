import { questions, calculateResults } from "./quiz.js";
let currentIndex = 0;
const answers = new Map();
const quiz = document.querySelector("#quiz");
const result = document.querySelector("#result");
const progress = document.querySelector("#progress");
const questionElement = document.querySelector("#question");
const optionsElement = document.querySelector("#options");
const message = document.querySelector("#message");
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
const submitButton = document.querySelector("#submit");
const restartButton = document.querySelector("#restart");
const scoreElement = document.querySelector("#score");
const correctElement = document.querySelector("#correct");
const incorrectElement = document.querySelector("#incorrect");
const reviewElement = document.querySelector("#review");
// Display the current question
function displayQuestion() {
    const question = questions[currentIndex];
    progress.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    questionElement.textContent = question.text;
    optionsElement.innerHTML = "";
    const selectedAnswer = answers.get(question.id);
    const isAnswered = answers.has(question.id);
    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        if (isAnswered && index === question.correctAnswer) {
            button.classList.add("correct");
        }
        if (isAnswered &&
            index === selectedAnswer &&
            selectedAnswer !== question.correctAnswer) {
            button.classList.add("wrong");
        }
        if (isAnswered && index === selectedAnswer) {
            button.classList.add("selected");
        }
        button.disabled = isAnswered;
        button.addEventListener("click", () => {
            selectAnswer(index);
        });
        optionsElement.appendChild(button);
    });
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === questions.length - 1;
    if (isAnswered) {
        message.textContent =
            selectedAnswer === question.correctAnswer
                ? "Correct! Well done."
                : `Incorrect! Correct answer: ${question.options[question.correctAnswer]}`;
    }
    else {
        message.textContent = "";
    }
}
// Store the selected answer
function selectAnswer(index) {
    const question = questions[currentIndex];
    if (answers.has(question.id)) {
        return;
    }
    answers.set(question.id, index);
    displayQuestion();
}
// Move to the next question
function nextQuestion() {
    if (currentIndex < questions.length - 1) {
        currentIndex++;
        displayQuestion();
    }
}
// Move to the previous question
function previousQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        displayQuestion();
    }
}
// Submit the quiz and display the report
function submitQuiz() {
    if (answers.size !== questions.length) {
        message.textContent = "Please answer all questions before submitting.";
        return;
    }
    const quizResult = calculateResults(questions, answers);
    quiz.hidden = true;
    result.hidden = false;
    scoreElement.textContent =
        `Your Score: ${quizResult.score} / ${questions.length}`;
    correctElement.textContent =
        `Correct Answers: ${quizResult.correctAnswers}`;
    incorrectElement.textContent =
        `Incorrect Answers: ${quizResult.incorrectAnswers}`;
    displayReview();
}
// Display the review of all questions
function displayReview() {
    reviewElement.innerHTML = "";
    questions.forEach((question, index) => {
        const selectedAnswer = answers.get(question.id);
        const reviewItem = document.createElement("div");
        reviewItem.classList.add("review-item");
        const questionText = document.createElement("h3");
        questionText.textContent = `${index + 1}. ${question.text}`;
        const selectedText = document.createElement("p");
        selectedText.textContent =
            `Your Answer: ${question.options[selectedAnswer]}`;
        const correctText = document.createElement("p");
        correctText.textContent =
            `Correct Answer: ${question.options[question.correctAnswer]}`;
        if (selectedAnswer === question.correctAnswer) {
            selectedText.classList.add("correct");
        }
        else {
            selectedText.classList.add("incorrect");
        }
        correctText.classList.add("correct");
        reviewItem.appendChild(questionText);
        reviewItem.appendChild(selectedText);
        reviewItem.appendChild(correctText);
        reviewElement.appendChild(reviewItem);
    });
}
// Restart the quiz
function restartQuiz() {
    currentIndex = 0;
    answers.clear();
    quiz.hidden = false;
    result.hidden = true;
    displayQuestion();
}
// Event listeners
nextButton.addEventListener("click", nextQuestion);
previousButton.addEventListener("click", previousQuestion);
submitButton.addEventListener("click", submitQuiz);
restartButton.addEventListener("click", restartQuiz);
// Start the quiz
displayQuestion();
