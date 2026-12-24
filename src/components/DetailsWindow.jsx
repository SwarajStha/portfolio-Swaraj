import Modal from "react-modal";
import { FaTimes } from "react-icons/fa";

Modal.setAppElement("#root");

/** The frame shared by the Experience and Education details: a bar with a path or branch name, and the content below. */
const DetailsWindow = ({ isOpen, onRequestClose, label, barText, barColor, isWide = false, children }) => (
  <Modal
    isOpen={isOpen}
    onRequestClose={onRequestClose}
    contentLabel={label}
    overlayClassName="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/90 p-4"
    className={`max-h-full w-full overflow-y-auto overscroll-contain rounded-lg border border-slate-700 bg-[#0f111a] text-gray-300 shadow-2xl outline-none ${isWide ? "max-w-[940px]" : "max-w-[720px]"}`}
  >
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-800 bg-[#1a1b26] pl-4">
      <span className="font-mono text-sm text-gray-400" style={{ color: barColor }}>{barText}</span>
      <button
        type="button"
        onClick={onRequestClose}
        aria-label="Close"
        className="flex h-11 w-11 items-center justify-center text-gray-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan-400"
      >
        <FaTimes size={18} aria-hidden="true" />
      </button>
    </div>
    {children}
  </Modal>
);

export default DetailsWindow;
