import { useState, useMemo } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { useTasks } from "../context/TaskContext";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks, reorderTasks } = useTasks();
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    if (filter === "completed") return tasks.filter((t) => t.completed);
    if (filter === "pending") return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    // Only allow reordering when viewing all tasks
    // When filtered, we need to find the actual task indices in the full array
    if (filter === "all") {
      reorderTasks(result.source.index, result.destination.index);
    } else {
      // Find the actual tasks being moved in the full tasks array
      const sourceTask = filteredTasks[result.source.index];
      const destTask = filteredTasks[result.destination.index];
      
      const sourceIndex = tasks.findIndex(t => t.id === sourceTask.id);
      const destIndex = tasks.findIndex(t => t.id === destTask.id);
      
      if (sourceIndex !== -1 && destIndex !== -1) {
        reorderTasks(sourceIndex, destIndex);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-center gap-2 mb-4 flex-wrap">
        {["all", "completed", "pending"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 sm:px-3 py-1.5 sm:py-1 text-sm sm:text-base rounded-lg capitalize font-medium active:scale-95 transition ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="tasks">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`flex flex-col gap-3 ${snapshot.isDraggingOver ? 'bg-gray-50 dark:bg-gray-800 rounded-lg p-1 transition-colors' : ''}`}
            >
              {filteredTasks.map((task, index) => (
                <Draggable key={task.id} draggableId={`${task.id}`} index={index}>
                  {(provided, snapshot) => (
                    <TaskItem
                      task={task}
                      index={index}
                      provided={provided}
                      snapshot={snapshot}
                    />
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
