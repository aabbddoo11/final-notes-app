function ConfirmModal({ isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Delete Note</h2>

        <p>
          Are you sure you want to delete this note?
        </p>

        <div className="modal-buttons">
           <button
            className="delete-btn"
            onClick={onConfirm}
          >
            Yes
          </button>
          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

         
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;