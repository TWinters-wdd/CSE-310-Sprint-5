import { Note } from "./Note.js";
import { NoteEditor } from "./NoteEditor.js";
const notes = [];
let nextNoteId = 1;
let activeNoteId = null;
class NoteDeletionError extends Error {
    constructor(message) {
        super(message);
        this.name = "NoteDeletionError";
    }
}
const newNoteBtn = document.querySelector("#newNoteBtn");
const noteList = document.querySelector("#noteList");
const noNotesDefault = document.querySelector("#noNotesDefault");
const noteEditorPanel = document.querySelector("#noteEditor");
const noteTitle = document.querySelector("#noteTitle");
const noteBody = document.querySelector("#noteBody");
const fontFamilySelect = document.querySelector("#fontFamily");
const fontSizeSelect = document.querySelector("#fontSize");
const fontColorInput = document.querySelector("#fontColor");
const deleteNoteBtn = document.querySelector("#deleteNoteBtn");
const noteStatus = document.querySelector("#noteStatus");
function deleteActiveNote() {
    if (notes.length === 0) {
        throw new NoteDeletionError("There are no notes to delete.");
    }
    if (activeNoteId === null) {
        throw new NoteDeletionError("No note is currently selected.");
    }
    const noteIndex = notes.findIndex((note) => note.id === activeNoteId);
    if (noteIndex === -1) {
        throw new NoteDeletionError("The selected note could not be found.");
    }
    notes.splice(noteIndex, 1);
    activeNoteId = null;
}
let editorController = null;
function createNewNote() {
    const newNote = new Note(nextNoteId);
    nextNoteId++;
    notes.unshift(newNote);
    activeNoteId = newNote.id;
    noteEditorPanel?.classList.remove("hidden");
    editorController?.openNote(newNote);
    if (noteStatus) {
        noteStatus.textContent = "";
    }
    renderNoteList();
}
function createPreviewText(body, maxLength) {
    const shortenedBody = body.replace(/\s+/g, " ").trim();
    if (shortenedBody.length === 0) {
        return "No text yet...";
    }
    if (shortenedBody.length <= maxLength) {
        return shortenedBody;
    }
    return `${shortenedBody.slice(0, maxLength).trimEnd()}...`;
}
function renderNoteList() {
    if (!noteList) {
        return;
    }
    const oldPreviews = noteList.querySelectorAll(".notePreview");
    oldPreviews.forEach((preview) => {
        preview.remove();
    });
    notes.forEach((note) => {
        const previewButton = document.createElement("button");
        previewButton.className = "notePreview";
        previewButton.type = "button";
        const previewTitle = document.createElement("span");
        previewTitle.className = "notePreviewTitle";
        previewTitle.textContent = note.title || "Untitled note";
        const previewBody = document.createElement("span");
        previewBody.className = "notePreviewBody";
        previewBody.textContent = createPreviewText(note.body, 80);
        previewButton.appendChild(previewTitle);
        previewButton.appendChild(previewBody);
        previewButton.addEventListener("click", () => {
            activeNoteId = note.id;
            if (noteStatus) {
                noteStatus.textContent = "";
            }
            noteEditorPanel?.classList.remove("hidden");
            editorController?.openNote(note);
        });
        noteList.appendChild(previewButton);
    });
    if (noNotesDefault) {
        noNotesDefault.style.display = notes.length === 0 ? "block" : "none";
    }
}
if (noteTitle &&
    noteBody &&
    fontFamilySelect &&
    fontSizeSelect &&
    fontColorInput) {
    editorController = new NoteEditor(noteTitle, noteBody, fontFamilySelect, fontSizeSelect, fontColorInput, renderNoteList);
}
newNoteBtn?.addEventListener("click", createNewNote);
deleteNoteBtn?.addEventListener("click", () => {
    try {
        deleteActiveNote();
        noteEditorPanel?.classList.add("hidden");
        editorController?.clear();
        renderNoteList();
        if (noteStatus) {
            noteStatus.textContent = "Note deleted.";
        }
    }
    catch (error) {
        if (error instanceof NoteDeletionError) {
            if (noteStatus) {
                noteStatus.textContent = error.message;
            }
        }
        else {
            console.error(error);
            if (noteStatus) {
                noteStatus.textContent = "An unexpected error occurred.";
            }
        }
    }
});
//# sourceMappingURL=Notes.js.map