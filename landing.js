import { quizSets } from './quiz-sets.js';

const cards = document.querySelector('#quiz-sets');
const template = document.querySelector('#quiz-card-template');

for (const quiz of quizSets) {
    const card = template.content.cloneNode(true);
    card.querySelector('a').href = quiz.href;
    card.querySelector('h2').textContent = quiz.title;
    card.querySelector('p').textContent = quiz.description;
    card.querySelector('.quiz-count').textContent = `${quiz.questions?.length ?? quiz.questionCount} ข้อ`;
    cards.append(card);
}
