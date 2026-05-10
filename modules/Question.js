export class Question {
    constructor(question,options,answer,index){
        this.question = question;
        this.options = options;
        this.answer = answer;
        this.index = index
    } 
    create(index){
        const questionDiv = document.createElement("div");
        questionDiv.classList.add('question')
        const questionLabel = document.createElement("label");
        questionLabel.textContent = `${index + 1}. ${this.question}`;
        questionLabel.setAttribute("for", `q${index+1}`);
        questionDiv.append(questionLabel);
        for(let option of this.options){
            const optionLabel = document.createElement("label");
            optionLabel.textContent = option;
            const optionInput = document.createElement("input");
            optionInput.type = "radio";
            optionInput.name = `q${index+1}`;
            optionInput.value = option;
            optionLabel.appendChild(optionInput);
            questionDiv.append(optionLabel);
        }
        return questionDiv
        }
    creatButtons(){
        
        const buttonsDiv = document.createElement("div");
        const resetBtn = document.createElement("button");
        const submitBtn = document.createElement("button");
        buttonsDiv.classList.add('buttons')
        resetBtn.classList.add('button')
        resetBtn.textContent = "Reset";
        resetBtn.setAttribute('id','resetBtn')
        submitBtn.classList.add('button')
        submitBtn.textContent = "Submit";
        submitBtn.setAttribute('id','submitBtn')
        buttonsDiv.append(resetBtn,submitBtn);
        return buttonsDiv
    }    
}