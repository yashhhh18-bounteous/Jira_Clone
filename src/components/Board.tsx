import { useSelector, useDispatch } from "react-redux";
import { DndContext, type DragEndEvent, closestCorners } from "@dnd-kit/core";
import Column from "./ui/Column";
import type { RootState } from "../store/store";
import { moveTask } from "../store/columnsSlice";

const Board = () => {
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.columns.columns);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    if (activeId === overId) return;

    // The column from which the task is being dragged from
    let sourceColumnId = "";
    let taskId = "";

    for (const column of columns) {
      const taskInColumn = column.tasks.find((task) => task.id === activeId);
      if (taskInColumn) {
        sourceColumnId = column.id;
        taskId = activeId;
        break;
      }
    }

    if (!sourceColumnId || !taskId) return;

    //destination column and index
    let destinationColumnId = "";
    let destinationIndex = 0;

    for (const column of columns) {
      if (column.id === overId) {
        // Dropping on a column
        destinationColumnId = column.id;
        destinationIndex = column.tasks.length;
        break;
      }

      // Check if dropping on a task
      const taskIndex = column.tasks.findIndex((task) => task.id === overId);
      if (taskIndex !== -1) {
        destinationColumnId = column.id;
        destinationIndex = taskIndex;
        break;
      }
    }

    if (!destinationColumnId) return;

    dispatch(
      moveTask({
        taskId,
        sourceColumnId,
        destinationColumnId,
        destinationIndex,
      }),
    );
  };

  return (
    <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
      <div className="flex-1 bg-white p-6 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-6 w-min">
          {columns.map((column) => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              color={column.color}
              tasks={column.tasks}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
};

export default Board;
