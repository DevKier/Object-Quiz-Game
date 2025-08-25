// 1. Create an array named questions
const questions = [
  {
    category: 'Science',
    question: 'What is the chemical symbol for water?',
    choices: ['H2O', 'O2', 'CO2'],
    answer: 'H2O',
  },
  {
    category: 'Geography',
    question: 'What is the capital of France?',
    choices: ['Paris', 'London', 'Rome'],
    answer: 'Paris',
  },
  {
    category: 'Math',
    question: 'What is 5 + 3?',
    choices: ['8', '10', '7'],
    answer: '8',
  },
  {
    category: 'History',
    question: 'Who was the first President of the USA?',
    choices: ['George Washington', 'Abraham Lincoln', 'Thomas Jefferson'],
    answer: 'George Washington',
  },
  {
    category: 'Sports',
    question: 'How many players are on a basketball team?',
    choices: ['5', '7', '11'],
    answer: '5',
  },
]

// 2. Function to get random question
function getRandomQuestion(arr) {
  const randomIndex = Math.floor(Math.random() * arr.length)
  return arr[randomIndex]
}

// 3. Function to get random computer choice
function getRandomComputerChoice(choices) {
  const randomIndex = Math.floor(Math.random() * choices.length)
  return choices[randomIndex]
}

// 4. Function to check results
function getResults(questionObj, computerChoice) {
  if (computerChoice === questionObj.answer) {
    return "The computer's choice is correct!"
  } else {
    return `The computer's choice is wrong. The correct answer is: ${questionObj.answer}`
  }
}

// Example run
const selectedQuestion = getRandomQuestion(questions)
const computerChoice = getRandomComputerChoice(selectedQuestion.choices)
console.log('Question:', selectedQuestion.question)
console.log("Computer's Choice:", computerChoice)
console.log(getResults(selectedQuestion, computerChoice))
