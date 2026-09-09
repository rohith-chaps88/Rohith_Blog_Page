import React, { useState } from "react";
import "./Modal.css";

export default function Modal() {
  const [modal, setModal] = useState(false);

  const toggleModal = () => {
    setModal((previous) => !previous);
  };

  return (
    <>
      <button onClick={toggleModal} className="btn-modal">
        About Me
      </button>

      {modal && (
        <div className="modal">
          <div className="overlay" onClick={toggleModal}></div>

          <div className="modal-content">
            <div className="modal-titlebar">
              <span><span aria-hidden="true">🌐</span> About Me</span>
              <button
                className="close-modal"
                onClick={toggleModal}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <h2>ABOUT ME</h2>
              <p>Hi, I'm Rohith. Welcome to my website!</p>
              <p>Add your background, interests, and experience here.</p>
            </div>

            <div className="modal-footer">
              <span>THINGS I LIKE</span>
              <span>SPORTS ☆ MUSIC ☆ TECHNOLOGY ☆ TRAVEL</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
