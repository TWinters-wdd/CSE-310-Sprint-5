import { Note } from "./Note.js";

export class NoteEditor {
    private currentNote: Note | null = null;

    constructor(
        private titleInput: HTMLInputElement,
        private bodyInput: HTMLTextAreaElement,
        private fontFamilySelect: HTMLSelectElement,
        private fontSizeSelect: HTMLSelectElement,
        private fontColorInput: HTMLInputElement,
        private onNoteChanged: () => void
    ) {
        this.attachEventListeners();
    }

    openNote(note: Note): void {
        this.currentNote = note;

        this.titleInput.value = note.title;
        this.bodyInput.value = note.body;

        this.fontFamilySelect.value = note.fontFamily;
        this.fontSizeSelect.value = String(note.fontSize);
        this.fontColorInput.value = note.fontColor;

        this.applyFormatting();
    }

    private applyFormatting(): void {
        if (!this.currentNote) {
            return;
        }

        this.bodyInput.style.fontFamily = this.currentNote.fontFamily;

        this.bodyInput.style.fontSize = `${this.currentNote.fontSize}px`;

        this.bodyInput.style.color = this.currentNote.fontColor;
    }

    private attachEventListeners(): void {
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