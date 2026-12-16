process.env.FOUNDATION_NOTES_DIRECTORY = __dirname;
process.env.FOUNDATION_NOTES_TITLE = 'APPSC AEE Civil Notes';
process.env.FOUNDATION_QUIZ_DIRECTORY = 'quizzes';
process.env.FOUNDATION_PAPER_I_COURSE = 'Paper_I_Course.md';
process.env.PORT ??= '3002';

require('../frontend/preview.cjs');
