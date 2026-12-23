const questions = [
    {
        text: 'Which tag is a heading?',
        choices: ['h1', 'p', 'div'],
        answer: 0
    },
    {
        text: 'Which language styles a page?',
        choices: ['CSS', 'SQL', 'C++'],
        answer: 0
    },
    {
        text: 'How many days in a week?',
        choices: ['5', '7', '9'],
        answer: 1
    }
];

let index = 0;
let score = 0;
let answered = false;

function render() {

    const questionElement = document.getElementById('question');
    const answersElement = document.getElementById('answers');
    const feedbackElement = document.getElementById('feedback');
    const nextButton = document.getElementById('next');

    questionElement.textContent = questions[index].text;

    answersElement.innerHTML = '';

    feedbackElement.textContent = '';

    answered = false;

    nextButton.disabled = true;

    questions[index].choices.forEach((choice, i) => {

        const button = document.createElement('button');

        button.textContent = choice;

        button.className = 'answer-btn';

        button.onclick = function () {

            if (answered) {
                return;
            }

            answered = true;

            const allButtons = answersElement.querySelectorAll('button');

            allButtons.forEach(btn => {
                btn.disabled = true;
            });

            if (i === questions[index].answer) {

                score++;

                feedbackElement.textContent = 'Correct! 🎉';

                button.classList.add('correct');

            } else {

                feedbackElement.textContent = 'Incorrect! ❌';

                button.classList.add('incorrect');

                allButtons[questions[index].answer].classList.add('correct');
            }

            nextButton.disabled = false;
        };

        answersElement.appendChild(button);

    });
}

document.getElementById('next').onclick = function () {

    if (!answered) {
        return;
    }

    index++;

    if (index < questions.length) {

        render();

    } else {

        document.getElementById('quiz').style.display = 'none';

        document.getElementById('result').textContent =
            'Quiz Completed! Your Score: ' + score + '/3';

    }
};

render();