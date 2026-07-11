import { useState } from "react";
import { FaTrash, FaEdit, FaSave, FaTimes } from "react-icons/fa";

function NoteItem({ note, deleteNote, updateNote }) {
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  function handleSave() {
    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    updateNote({
      ...note,
      title,
      content,
    });

    setIsEditing(false);
  }

  function handleCancel() {
    setTitle(note.title);
    setContent(note.content);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <article className="note-card">
        <input
          className="edit-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="edit-textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="actions">
          <button className="save-btn" onClick={handleSave}>
            <FaSave />
            Save
          </button>

          <button className="cancel-btn" onClick={handleCancel}>
            <FaTimes />
            Cancel
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="note-card">
      <div className="note-header">
        <h2>{note.title}</h2>

        <div className="actions">
          <button
            className="edit-btn"
            onClick={() => setIsEditing(true)}
          >
            <FaEdit />
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteNote(note.id)}
          >
            <FaTrash />
          </button>
        </div>
      </div>

      <p className="note-content">
        {note.content}
      </p>

<p className="added">
  📅 {new Date(note.addedOn).toLocaleDateString()} • 🕒{" "}
  {new Date(note.addedOn).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}
</p>    </article>
  );
}

export default NoteItem;