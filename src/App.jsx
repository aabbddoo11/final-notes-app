import { useState, useEffect } from "react";
import Nav from "./compos/navbar";
import NoteForm from "./compos/NoteForm";
import NoteList from "./compos/NoteList";
import "./App.css";
import ConfirmModal from "./compos/ConfirmModal";

function App() {
  const [showModal, setShowModal] = useState(false);

  const [noteToDelete, setNoteToDelete] = useState(null);
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [search, setSearch] = useState("");
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(note) {
    setNotes((prevNotes) => [...prevNotes, note]);
  }
  function openDeleteModal(id) {
    setNoteToDelete(id);
    setShowModal(true);
  }
  function confirmDelete() {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== noteToDelete)
    );

    setShowModal(false);
    setNoteToDelete(null);
  }


  function updateNote(updatedNote) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id ? updatedNote : note
      )
    );
  }

  return (
    <>
      <Nav
        search={search}
        setSearch={setSearch}
      />
      <main className="container">
        <NoteForm addNote={addNote} />

        <NoteList
  notes={filteredNotes}
  deleteNote={openDeleteModal}
  updateNote={updateNote}
/>

      </main>
      <ConfirmModal
  isOpen={showModal}
  onCancel={() => {
    setShowModal(false);
    setNoteToDelete(null);
  }}
  onConfirm={confirmDelete}
/>
    </>
  );
}

export default App;