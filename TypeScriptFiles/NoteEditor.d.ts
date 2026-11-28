import { Note } from "./Note.js";
export declare class NoteEditor {
    private titleInput;
    private bodyInput;
    private fontFamilySelect;
    private fontSizeSelect;
    private fontColorInput;
    private onNoteChanged;
    private currentNote;
    constructor(titleInput: HTMLInputElement, bodyInput: HTMLTextAreaElement, fontFamilySelect: HTMLSelectElement, fontSizeSelect: HTMLSelectElement, fontColorInput: HTMLInputElement, onNoteChanged: () => void);
    openNote(note: Note): void;
    clear(): void;
    private populateFontOptions;
    private applyFormatting;
    private attachEventListeners;
}
//# sourceMappingURL=NoteEditor.d.ts.map