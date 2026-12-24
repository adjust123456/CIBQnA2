import { scamQuestions } from './scam-questions.js';

export const quizSets = [
    {
        title: 'ตอบคำถามลุ้นจับไข่หนุมาน',
        description: 'สุ่มคำถามเกี่ยวกับตำรวจสอบสวนกลางและการป้องกันภัยออนไลน์',
        href: './quiz-hanuman.html',
        questionCount: 7,
    },
    {
        id: 'scam',
        title: 'รู้ทันมิจฉาชีพ',
        description: 'เลือกคำตอบจากสถานการณ์หลอกลวงใกล้ตัว แล้วเฉลยพร้อมกัน',
        href: './quiz.html?set=scam',
        questions: scamQuestions,
    },
];
