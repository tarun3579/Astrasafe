function SOSModal({
  show,
  onClose,
  onConfirm,
}) {

  if (!show) return null;

  return (

    <div className="modal-overlay">

      <div className="sos-modal">

        <h2>Emergency Alert</h2>

        <p>
          Are you sure you want
          to activate emergency SOS?
        </p>

        <div className="modal-buttons">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={onConfirm}
          >
            Activate SOS
          </button>

        </div>

      </div>

    </div>
  );
}

export default SOSModal;