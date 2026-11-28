export class Note {
    id: number;
    title: string;
    body: string;
    fontFamily: string;
    fontSize: number;
    fontColor: string;

    constructor(id: number) {
        this.id = id;
        this.title = "Untitled Note";
        this.body = "";
        this.fontFamily = "Arial";
        this.fontSize = 16;
        this.fontColor = "#000000";
    }
}