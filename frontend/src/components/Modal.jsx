import React from "react";
import ReactDOM from "react-dom";
import { modalStyles as styles } from "../assets/dummystyle";
import { X } from "lucide-react";

const Modal = ({
  children,
  isOpen,
  onClose,
  title,
  hideHeader,
  showActionBtn,
  actionBtnIcon,
  actionBtnText,
  onActionClick = () => {},
  actionBtnClassName = "",
  maxWidth = "max-w-lg", // default width
}) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay}>
      <div className={`${styles.container} ${maxWidth}`}>
        {/* Header */}
        {!hideHeader && (
          <div className={styles.header}>
            <h3 className={styles.title}>{title}</h3>

            {showActionBtn && (
              <button
                className={`${styles.actionButton} ${actionBtnClassName}`}
                onClick={onActionClick}
              >
                {actionBtnIcon}
                {actionBtnText}
              </button>
            )}

            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* If hideHeader → still show a top-right close button */}
        {hideHeader && (
          <button
            type="button"
            className={`${styles.closeButton} absolute top-4 right-4`}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        )}

        {/* Body */}
        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
