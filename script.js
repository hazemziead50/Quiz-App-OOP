import {Question} from './modules/Question.js'
import {QuestionList} from './modules/QuestionList.js'
import { Storage } from './modules/Storage.js'
const questions = [
    {
        question: "ما هي عاصمة فرنسا؟",
        options: ["باريس", "لندن", "برلين", "مدريد"],
        answer: "باريس"
    },
    {
        question: "ما هو أكبر كوكب في مجموعتنا الشمسية؟",
        options: ["الأرض", "المريخ", "المشتري", "زحل"],
        answer: "المشتري"
    },
    {
        question: "ما ناتج 5 + 3؟",
        options: ["6", "7", "8", "9"],
        answer: "8"
    },
    {
        question: "ما هو الرمز الكيميائي للماء؟",
        options: ["H2O", "CO2", "O2", "NaCl"],
        answer: "H2O"
    },
    {
        question: "أي عنصر كيميائي يرمز له بالرمز'Fe'؟ ",
        options: ["الحديد", "الفلور", "الفضة", "الذهب"],
        answer: "الحديد"
    }
]; 
const quizForm = document.getElementById("quizForm");
const resultDiv = document.getElementById("result");

const questionList = new QuestionList("quizForm");
const storage = new Storage('Answers',quizForm,questions,resultDiv)

document.addEventListener('DOMContentLoaded', e =>{
    questions.forEach((question, index) => {
        console.log(index+1)
        const questionObj = new Question(question.question, question.options, question.answer);
        questionList.append(questionObj.create(index))
        if(index+1 === questions.length) questionList.append(questionObj.creatButtons())
    })
        storage.loadAnswers()
        quizForm.addEventListener('change', e =>{
            storage.saveAnswer()
        })
        submitBtn.addEventListener('click',e =>{
            e.preventDefault()
            storage.corecting()
            storage.clearInputs()
            quizForm.reset()
        })
        resetBtn.addEventListener('click', e => {
            e.preventDefault()
            storage.clearInputs()
            quizForm.reset()
            resultDiv.innerHTML = ''
            resultDiv.classList.remove('pass','fail')
        })
})
