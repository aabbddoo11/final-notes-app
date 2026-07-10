import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote, updateNote }) {
  return (
    <section className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          updateNote={updateNote}
        />
      ))}
    </section>
  );
}

export default NoteList;