export class Storage{
    #key
    #form
    #questions
    #resultDiv
    constructor(key,form,questions,resultDiv){
        this.#key = key
        this.#form = form
        this.#questions=questions
        this.#resultDiv=resultDiv
    }
    saveAnswer(){
        const datainputs = new FormData(this.#form)
        let answers = {}
        this.#questions.forEach((q,index)=>{
            let selected = datainputs.get(`q${index+1}`)
            if (selected) answers[`q${index + 1}`] = selected;
        })
        localStorage.setItem(this.#key,JSON.stringify(answers))
    }
    loadAnswers(){
        let save = JSON.parse(localStorage.getItem(this.#key))||[]
        for (const key in save) {
            let input = document.querySelector(`input[name="${key}"][value="${save[key]}"]`)
            if(input)input.checked = true
        }
    }
    clearInputs(){
        localStorage.removeItem(this.#key)
        this.#form.reset()
    }
    corecting(){
        const dataInputs = JSON.parse(localStorage.getItem(this.#key))||[]
            let score = 0
            this.#questions.forEach((q,index) => {
                for (const key in dataInputs) {
                    const selected = dataInputs[key]
                    if(selected===q.answer) score++
                }
            })
        if(score>=3){
            this.#resultDiv.innerHTML = `نتيجتك: ${score} / ${this.#questions.length} <br> You are pass`;
            this.#resultDiv.classList.add('pass')
        }else{
            this.#resultDiv.innerHTML = `نتيجتك: ${score} / ${this.#questions.length} <br> You are fail`;
            this.#resultDiv.classList.add('fail')
        }
    }
}