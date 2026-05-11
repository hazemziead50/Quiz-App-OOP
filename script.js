import {Question, MultipleChoiceQuestion, TrueFalseQuestion} from './modules/Question.js'
import {QuestionList} from './modules/QuestionList.js'
import { Storage } from './modules/Storage.js'
const questions = [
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
        question:"هل باريس عاصمة فرنسا؟" ,
        options: ["صح","خطأ"],
        answer: "صح"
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
        let questionObj;
        // إذا كان يوجد خيارات، اعتبره اختيار من متعدد، وإلا اعتبره صح أو خطأ
        if (question.options && question.options.length > 0) {
            questionObj = new MultipleChoiceQuestion(question.question, question.options, question.answer, index);
        } else {
            questionObj = new TrueFalseQuestion(question.question, question.answer, index);
        }
        questionList.append(questionObj.create(index));
        if(index+1 === questions.length) questionList.append(questionObj.creatButtons());
    });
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
