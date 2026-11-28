import { Note } from "./Note.js";
const fontOptions = [
    ["Arial", "Arial"],
    ["Georgia", "Georgia"],
    ["Verdana", "Verdana"],
    ["Courier New", "Courier New"]
];
export class NoteEditor {
    titleInput;
    bodyInput;
    fontFamilySelect;
    fontSizeSelect;
    fontColorInput;
    onNoteChanged;
    currentNote = null;
    constructor(titleInput, bodyInput, fontFamilySelect, fontSizeSelect, fontColorInput, onNoteChanged) {
        this.titleInput = titleInput;
        this.bodyInput = bodyInput;
        this.fontFamilySelect = fontFamilySelect;
        this.fontSizeSelect = fontSizeSelect;
        this.fontColorInput = fontColorInput;
        this.onNoteChanged = onNoteChanged;
        this.populateFontOptions();
        this.attachEventListeners();
    }
    openNote(note) {
        this.currentNote = note;
        this.titleInput.value = note.title;
        this.bodyInput.value = note.body;
        this.fontFamilySelect.value = note.fontFamily;
        this.fontSizeSelect.value = String(note.fontSize);
        this.fontColorInput.value = note.fontColor;
        this.applyFormatting();
    }
    clear() {
        this.currentNote = null;
        this.titleInput.value = "";
        this.bodyInput.value = "";
        this.fontFamilySelect.value = "Arial";
        this.fontSizeSelect.value = "16";
        this.fontColorInput.value = "#000000";
        this.bodyInput.style.fontFamily = "";
        this.bodyInput.style.fontSize = "";
        this.bodyInput.style.color = "";
    }
    populateFontOptions() {
        fontOptions.forEach(([displayName, cssValue]) => {
            const option = document.createElement("option");
            option.textContent = displayName;
            option.value = cssValue;
            this.fontFamilySelect.appendChild(option);
        });
    }
    applyFormatting() {
        if (!this.currentNote) {
            return;
        }
        this.bodyInput.style.fontFamily = this.currentNote.fontFamily;
        this.bodyInput.style.fontSize = `${this.currentNote.fontSize}px`;
        this.bodyInput.style.color = this.currentNote.fontColor;
    }
    attachEventListeners() {
        this.titleInput.addEventListener("input", () => {
            if (!this.currentNote) {
                return;
            }
            this.currentNote.title = this.titleInput.value;
            this.onNoteChanged();
        });
        this.bodyInput.addEventListener("input", () => {
            if (!this.currentNote) {
                return;
            }
            this.currentNote.body = this.bodyInput.value;
            this.onNoteChanged();
        });
        this.fontFamilySelect.addEventListener("change", () => {
            if (!this.currentNote) {
                return;
            }
            this.currentNote.fontFamily = this.fontFamilySelect.value;
            this.applyFormatting();
            this.onNoteChanged();
        });
        this.fontSizeSelect.addEventListener("change", () => {
            if (!this.currentNote) {
                return;
            }
            this.currentNote.fontSize = Number(this.fontSizeSelect.value);
            this.applyFormatting();
            this.onNoteChanged();
        });
        this.fontColorInput.addEventListener("input", () => {
            if (!this.currentNote) {
                return;
            }
            this.currentNote.fontColor = this.fontColorInput.value;
            this.applyFormatting();
            this.onNoteChanged();
        });
    }
}
//# sourceMappingURL=NoteEditor.js.map