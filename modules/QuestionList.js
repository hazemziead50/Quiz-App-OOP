export class QuestionList{
    #container
    constructor(selector){
        this.#container = document.getElementById(selector);
    }
    append(question){
        this.#container.append(question);
    }
}