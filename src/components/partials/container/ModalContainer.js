// ModalContainer.js - کامپوننت والد
"use client";

function ModalContainer({ children, isOpen, setIsOpen }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl transform transition-all duration-300 scale-100">
        <div className="relative p-6">
          {children}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 left-4 w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 hover:text-gray-800 transition-colors duration-200 text-lg font-bold"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalContainer;