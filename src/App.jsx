import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";
import { TaskProvider } from "./context/TaskContext";

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen flex flex-col items-center justify-center p-2 sm:p-4 py-8 sm:py-4">
        <ThemeToggle />
        <div className="w-full max-w-md bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg">
          <h1 className="text-xl sm:text-2xl font-semibold text-center mb-4 text-gray-900 dark:text-gray-100">
            Task Manager
          </h1>
          <TaskInput />
          <TaskList />
        </div>
      </div>
    </TaskProvider>
  );
}
