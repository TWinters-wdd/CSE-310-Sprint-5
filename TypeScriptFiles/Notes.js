"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const notes = [];
let nextNoteId = 1;
let activeNoteId = null;
const newNoteBtn = document.querySelector("#newNoteBtn");
const noteList = document.querySelector("#noteList");
const noNotesDefault = document.querySelector("#noNotesDefault");
const noteEditor = document.querySelector("#noteEditor");
const noteTitle = document.querySelector("#noteTitle");
const noteBody = document.querySelector("#noteBody");
function createNewNote() {
    const newNote = {
        id: nextNoteId,
        title: "Untitled Note",
        body: ""
    };
    nextNoteId++;
    notes.unshift(newNote);
    activeNoteId = newNote.id;
    noteEditor?.classList.remove("hidden");
    renderNoteList();
    loadActiveNote();
    noteTitle?.focus();
}
function loadActiveNote() {
    const activeNote = notes.find((note) => note.id === activeNoteId);
    if (!activeNote) {
        return;
    }
    if (noteTitle) {
        noteTitle.value = activeNote.title;
    }
    if (noteBody) {
        noteBody.value = activeNote.body;
    }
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
        previewBody.textContent = note.body.slice(0, 80) || "No text yet...";
        previewButton.appendChild(previewTitle);
        previewButton.appendChild(previewBody);
        previewButton.addEventListener("click", () => {
            activeNoteId = note.id;
            loadActiveNote();
        });
        noteList.appendChild(previewButton);
    });
    if (noNotesDefault) {
        noNotesDefault.style.display = notes.length === 0 ? "block" : "none";
    }
}
newNoteBtn?.addEventListener("click", createNewNote);
noteTitle?.addEventListener("input", () => {
    const activeNote = notes.find((note) => note.id === activeNoteId);
    if (!activeNote || !noteTitle) {
        return;
    }
    activeNote.title = noteTitle.value;
    renderNoteList();
});
noteBody?.addEventListener("input", () => {
    const activeNote = notes.find((note) => note.id === activeNoteId);
    if (!activeNote || !noteBody) {
        return;
    }
    activeNote.body = noteBody.value;
    renderNoteList();
});
//# sourceMappingURL=Notes.js.map