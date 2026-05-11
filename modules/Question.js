// الكلاس الأب
export class Question {
    constructor(question, answer, index) {
        this.question = question;
        this.answer = answer;
        this.index = index;
    }
    // دالة عامة لإنشاء السؤال (تُكتب في الأب ويمكن تجاوزها في الأبناء)
    create(index) {
        throw new Error('You must implement create() in the subclass');
    }
    creatButtons() {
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
        return buttonsDiv;
    }
}

// كلاس أسئلة الاختيار من متعدد
export class MultipleChoiceQuestion extends Question {
    constructor(question, options, answer, index) {
        super(question, answer, index);
        this.options = options;
    }
    create(index) {
        const questionDiv = document.createElement("div");
        questionDiv.classList.add('question');
        const questionLabel = document.createElement("label");
        questionLabel.textContent = `${index + 1}. ${this.question}`;
        questionLabel.setAttribute("for", `q${index+1}`);
        questionDiv.append(questionLabel);
        for (let option of this.options) {
            const optionLabel = document.createElement("label");
            optionLabel.textContent = option;
            const optionInput = document.createElement("input");
            optionInput.type = "radio";
            optionInput.name = `q${index+1}`;
            optionInput.value = option;
            optionLabel.appendChild(optionInput);
            questionDiv.append(optionLabel);
        }
        return questionDiv;
    }
}

// كلاس أسئلة الصح والخطأ
export class TrueFalseQuestion extends Question {
    constructor(question, answer, index) {
        super(question, answer, index);
        this.options = ["صح", "خطأ"];
    }
    create(index) {
        const questionDiv = document.createElement("div");
        questionDiv.classList.add('question');
        const questionLabel = document.createElement("label");
        questionLabel.textContent = `${index + 1}. ${this.question}`;
        questionLabel.setAttribute("for", `q${index+1}`);
        questionDiv.append(questionLabel);
        for (let option of this.options) {
            const optionLabel = document.createElement("label");
            optionLabel.textContent = option;
            const optionInput = document.createElement("input");
            optionInput.type = "radio";
            optionInput.name = `q${index+1}`;
            optionInput.value = option;
            optionLabel.appendChild(optionInput);
            questionDiv.append(optionLabel);
        }
        return questionDiv;
    }
}