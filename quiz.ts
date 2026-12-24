export interface Question {
    id: number;
    text: string;
    options: string[];
    correctAnswer: number;
}

export interface QuizResult {
    score: number;
    correctAnswers: number;
    incorrectAnswers: number;
}

export const questions: Question[] = [
    {
        id: 1,
        text: "Which language runs in a browser?",
        options: ["Python", "Java", "JavaScript", "C"],
        correctAnswer: 2
    },
    {
        id: 2,
        text: "Which keyword declares a constant?",
        options: ["var", "let", "const", "static"],
        correctAnswer: 2
    },
    {
        id: 3,
        text: "Which HTML tag creates a hyperlink?",
        options: ["<p>", "<a>", "<h1>", "<div>"],
        correctAnswer: 1
    },
    {
        id: 4,
        text: "Which method adds an element to an array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        correctAnswer: 2
    },
    {
        id: 5,
        text: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        correctAnswer: 2
    }
];

export function calculateResults(
    questions: Question[],
    answers: Map<number, number>
): QuizResult {
    let score = 0;

    questions.forEach((question) => {
        if (answers.get(question.id) === question.correctAnswer) {
            score++;
        }
    });

    return {
        score,
        correctAnswers: score,
        incorrectAnswers: questions.length - score
    };
}