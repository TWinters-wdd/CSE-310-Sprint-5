import { Note } from "./Note.js";
import { NoteEditor } from "./NoteEditor.js";

const notes: Note[] = [];
let nextNoteId = 1;
let activeNoteId: number | null = null;

class NoteDeletionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NoteDeletionError";
    }
}

const newNoteBtn = document.querySelector<HTMLButtonElement>("#newNoteBtn");
const noteList = document.querySelector<HTMLElement>("#noteList");
const noNotesDefault = document.querySelector<HTMLElement>("#noNotesDefault");
const noteEditorPanel = document.querySelector<HTMLElement>("#noteEditor");
const noteTitle = document.querySelector<HTMLInputElement>("#noteTitle");
const noteBody = document.querySelector<HTMLTextAreaElement>("#noteBody");
const fontFamilySelect = document.querySelector<HTMLSelectElement>("#fontFamily");
const fontSizeSelect = document.querySelector<HTMLSelectElement>("#fontSize");
const fontColorInput = document.querySelector<HTMLInputElement>("#fontColor");
const deleteNoteBtn = document.querySelector<HTMLButtonElement>("#deleteNoteBtn");
const noteStatus = document.querySelector<HTMLElement>("#noteStatus");

function deleteActiveNote(): void {
    if (notes.length === 0) {
        throw new NoteDeletionError(
            "There are no notes to delete."
        );
    }

    if (activeNoteId === null) {
        throw new NoteDeletionError(
            "No note is currently selected."
        );
    }

    const noteIndex = notes.findIndex(
        (note: Note) => note.id === activeNoteId
    );

    if (noteIndex === -1) {
        throw new NoteDeletionError(
            "The selected note could not be found."
        );
    }

    notes.splice(noteIndex, 1);
    activeNoteId = null;
}

let editorController: NoteEditor | null = null;

function createNewNote(): void {
    const newNote: Note = new Note(nextNoteId);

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

function createPreviewText(
    body: string,
    maxLength: number
): string {
    const shortenedBody = body.replace(/\s+/g, " ").trim();

    if (shortenedBody.length === 0) {
        return "No text yet...";
    }

    if (shortenedBody.length <= maxLength) {
        return shortenedBody;
    }

    return `${shortenedBody.slice(0, maxLength).trimEnd()}...`;
}

function renderNoteList(): void {
    if (!noteList) {
        return;
    }

    const oldPreviews = noteList.querySelectorAll(".notePreview");

    oldPreviews.forEach((preview: Element) => {
        preview.remove();
    });

    notes.forEach((note: Note) => {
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

if (
    noteTitle &&
    noteBody &&
    fontFamilySelect &&
    fontSizeSelect &&
    fontColorInput
) {
    editorController = new NoteEditor(
        noteTitle,
        noteBody,
        fontFamilySelect,
        fontSizeSelect,
        fontColorInput,
        renderNoteList
    );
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
    } catch (error) {
        if (error instanceof NoteDeletionError) {
            if (noteStatus) {
                noteStatus.textContent = error.message;
            }
        } else {
            console.error(error);

            if (noteStatus) {
                noteStatus.textContent = "An unexpected error occurred.";
            }
        }
    }
});