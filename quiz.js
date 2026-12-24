import { quizSets } from './quiz-sets.js';

const quizId = new URLSearchParams(location.search).get('set') ?? 'scam';
const quiz = quizSets.find((set) => set.id === quizId);
const byId = (id) => document.getElementById(id);

if (quiz?.questions?.length) {
    startQuiz(quiz);
} else {
    byId('quiz-error').hidden = false;
}

function startQuiz({ title, questions }) {
    const question = byId('question-title');
    const number = byId('question-number');
    const options = byId('options');
    const answer = byId('answer');
    const reveal = byId('reveal');
    const randomQuestion = byId('random-question');
    const previous = byId('previous');
    const next = byId('next');
    const questionLinks = byId('question-links');
    let currentIndex = 0;
    let responses = questions.map(() => ({ selected: null, revealed: false }));

    document.title = `${title} | CIB`;
    byId('quiz-title').textContent = title;

    const optionButtons = ['A', 'B', 'C', 'D'].map((letter) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'option';

        const badge = document.createElement('span');
        badge.className = 'option-letter';
        badge.textContent = letter;
        const text = document.createElement('span');
        button.append(badge, text);

        button.addEventListener('click', () => {
            responses[currentIndex].selected = letter;
            renderResponse();
        });
        options.append(button);
        return { letter, button, text };
    });

    const jumpButtons = questions.map(({ number }, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'control question-link';
        button.textContent = number;
        button.setAttribute('aria-label', `ข้อ ${number}`);
        button.addEventListener('click', () => goTo(index));
        questionLinks.append(button);
        return button;
    });

    function randomCandidates() {
        const candidates = [];
        for (const [index, { revealed }] of responses.entries()) {
            if (index !== currentIndex && !revealed) candidates.push(index);
        }
        return candidates;
    }

    function renderResponse() {
        const { selected, revealed } = responses[currentIndex];
        const { correct, options } = questions[currentIndex];

        for (const { letter, button } of optionButtons) {
            button.setAttribute('aria-pressed', String(letter === selected));
            button.classList.toggle('is-correct', revealed && letter === correct);
            button.classList.toggle('is-incorrect', revealed && letter === selected && letter !== correct);
            button.disabled = revealed;
        }

        // Keep focus on the reveal button after activation so keyboard users can continue.
        reveal.setAttribute('aria-disabled', String(revealed));
        answer.textContent = revealed ? `คำตอบที่ถูกต้องคือ ${correct}. ${options[correct]}` : '';
        randomQuestion.disabled = randomCandidates().length === 0;
    }

    function renderQuestion() {
        const item = questions[currentIndex];
        number.textContent = `ข้อ ${item.number} จาก ${questions.length}`;
        question.textContent = item.question;

        for (const { letter, text } of optionButtons) {
            text.textContent = item.options[letter];
        }

        for (const [index, button] of jumpButtons.entries()) {
            if (index === currentIndex) {
                button.setAttribute('aria-current', 'step');
            } else {
                button.removeAttribute('aria-current');
            }
        }

        previous.disabled = currentIndex === 0;
        next.disabled = currentIndex === questions.length - 1;
        renderResponse();
    }

    function goTo(index) {
        if (index < 0 || index >= questions.length) return;
        currentIndex = index;
        renderQuestion();
        question.focus();
    }

    reveal.addEventListener('click', () => {
        const response = responses[currentIndex];
        if (response.revealed) return;
        response.revealed = true;
        renderResponse();
    });

    randomQuestion.addEventListener('click', () => {
        const candidates = randomCandidates();
        const drawn = candidates[Math.floor(Math.random() * candidates.length)];
        if (drawn !== undefined) goTo(drawn);
    });

    previous.addEventListener('click', () => goTo(currentIndex - 1));
    next.addEventListener('click', () => goTo(currentIndex + 1));
    byId('reset').addEventListener('click', () => {
        responses = questions.map(() => ({ selected: null, revealed: false }));
        goTo(0);
    });

    // Arrow shortcuts apply to the question or the page. Focused controls keep native behavior.
    document.addEventListener('keydown', (event) => {
        if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.target !== document.body && event.target !== question) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        goTo(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    });

    renderQuestion();
    byId('quiz-content').hidden = false;
}
