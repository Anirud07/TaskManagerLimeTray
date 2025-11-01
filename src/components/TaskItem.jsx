import { useTasks } from "../context/TaskContext";

export default function TaskItem({ task, index, provided, snapshot }) {
  const { toggleTask, deleteTask } = useTasks();

  const getStyle = (style, snapshot) => {
    if (!style) return {};
    
    return {
      ...style,
      userSelect: 'none',
      ...(snapshot.isDragging && {
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        opacity: 0.95,
      }),
      ...(!snapshot.isDragging && {
        transition: 'background-color 0.2s ease, border-color 0.2s ease',
      }),
    };
  };

  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      style={getStyle(provided.draggableProps.style, snapshot)}
      className={`flex justify-between items-center p-3 sm:p-3 rounded-lg shadow-sm border gap-2 ${
        snapshot.isDragging
          ? 'bg-blue-500 dark:bg-blue-600 border-blue-400 dark:border-blue-500 text-white shadow-xl z-50'
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100'
      }`}
    >
      {/* Drag Handle - dedicated area for dragging */}
      <div
        {...provided.dragHandleProps}
        className="cursor-grab active:cursor-grabbing flex-shrink-0 mr-1 p-2 -ml-1 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 select-none"
        aria-label="Drag to reorder"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="pointer-events-none"
        >
          <circle cx="7" cy="7" r="1.5" />
          <circle cx="13" cy="7" r="1.5" />
          <circle cx="7" cy="10" r="1.5" />
          <circle cx="13" cy="10" r="1.5" />
          <circle cx="7" cy="13" r="1.5" />
          <circle cx="13" cy="13" r="1.5" />
        </svg>
      </div>

      {/* Task Text - clickable to toggle */}
      <div
        onClick={() => !snapshot.isDragging && toggleTask(task.id)}
        className={`flex-1 cursor-pointer text-sm sm:text-base break-words select-none ${
          task.completed
            ? 'line-through text-gray-500 dark:text-gray-400'
            : snapshot.isDragging
            ? 'text-white'
            : 'text-gray-900 dark:text-gray-100'
        }`}
      >
        {task.text}
      </div>

      {/* Delete Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteTask(task.id);
        }}
        className={`flex-shrink-0 p-1 text-lg sm:text-base font-bold min-w-[32px] min-h-[32px] flex items-center justify-center transition ${
          snapshot.isDragging
            ? 'text-white hover:text-red-200'
            : 'text-red-500 hover:text-red-700 dark:hover:text-red-400'
        } active:scale-95`}
        aria-label="Delete task"
      >
        ✕
      </button>
    </div>
  );
}
