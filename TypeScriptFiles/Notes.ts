interface Note {
    id: number;
    title: string;
    body: string;
}

const notes: Note[] = [];
let nextNoteId = 1;
let activeNoteId: number | null = null;

const newNoteBtn = document.querySelector<HTMLButtonElement>("#newNoteBtn");
const noteList = document.querySelector<HTMLElement>("#noteList");
const noNotesDefault = document.querySelector<HTMLElement>("#noNotesDefault");
const noteEditor = document.querySelector<HTMLElement>("#noteEditor");
const noteTitle = document.querySelector<HTMLInputElement>("#noteTitle");
const noteBody = document.querySelector<HTMLTextAreaElement>("#noteBody");

function createNewNote(): void {
    const newNote: Note = {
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

function loadActiveNote(): void {
    const activeNote = notes.find(
        (note: Note) => note.id === activeNoteId
    );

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
    const activeNote = notes.find(
        (note: Note) => note.id === activeNoteId
    );

    if (!activeNote || !noteTitle) {
        return;
    }

    activeNote.title = noteTitle.value;
    renderNoteList();
});

noteBody?.addEventListener("input", () => {
    const activeNote = notes.find(
        (note: Note) => note.id === activeNoteId
    );

    if (!activeNote || !noteBody) {
        return;
    }

    activeNote.body = noteBody.value;
    renderNoteList();
});