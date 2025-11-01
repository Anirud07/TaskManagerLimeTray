import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskInput() {
  const [text, setText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") {
      setShowModal(true);
      return;
    }
    addTask(text.trim());
    setText("");
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 transition font-medium whitespace-nowrap"
        >
          Add
        </button>
      </form>

      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 max-w-sm w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
                Empty Task
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl sm:text-2xl leading-none p-1 -mr-1"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4">
              Please write something before adding a task.
            </p>
            <button
              onClick={closeModal}
              className="w-full px-4 py-2.5 sm:py-2 text-base sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition font-medium"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
