import { useCallback, useEffect, useState } from "react";
import { Card, Button, Nav, ButtonGroup, InputGroup, Form } from "react-bootstrap";
import TaskTable from "../components/task/TaskTable";
import TaskModal from "../components/task/TaskModal";
import "../style/task.css";
import useApi from "../hooks/useApi";
import { clearCompletedTasks, completeTask, createTask, deleteTask, getAllTasks, updateTask } from "../services/taskService";
import TablePagination from "../components/common/TablePagination";
import DeleteModal from "../components/common/DeleteModal";
import TaskBoard from "../components/task/TaskBoard";
import { toast } from "react-toastify";
import ClearCompletedModal from "../components/common/ClearCompletedModal";

function Tasks() {
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [mountModal, setMountModal] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 5,
    totalRecords: 0,
    totalPages: 1
  })

  let { page, limit } = pagination
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState("table");
  const { request: taskList, loading: taskLoading, error: taskError } = useApi(getAllTasks);
  const { request: createTaskApi, loading: taskCreateLoading, error: taskCreateError } = useApi(createTask);
  const {
    request: updateTaskApi,
    loading: taskUpdateLoading,
    error: taskUpdateError
  } = useApi(updateTask);
  const {
    request: completeTaskApi,
    loading: completeTaskLoading,
    error: completeTaskError
  } = useApi(completeTask)
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const {
    request: deleteTaskApi,
    loading: taskDeleteLoading,
    error: taskDeleteError
  } = useApi(deleteTask);

  const [showClearModal, setShowClearModal] = useState(false);

  const {
    request: clearCompletedApi,
    loading: clearCompletedLoading,
    error: clearCompletedError
  } = useApi(clearCompletedTasks);

  const handleTaskData = useCallback(async () => {
    try {
      const response = await taskList({
        isPaginated: view === "table",
        page,
        limit,
        category: category === "All" ? undefined : category,
        search: debouncedSearch || undefined
      });

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      setTasks(
        response.data.map(dt => ({
          ...dt,
          status: dt.isCompleted
            ? "Completed"
            : dt.dueDate && new Date(dt.dueDate) < today
              ? "Overdue"
              : "Pending"
        }))
      );

      if (view === "table" && response?.pagination) {
        setPagination(prev => ({
          ...prev,
          totalRecords: response.pagination.count ?? 0,
          totalPages: response.pagination.totalPages ?? 1
        }));
      }

    } catch (error) {
      console.error(error);
    }
  }, [taskList, page, limit, category, view, debouncedSearch]);

  useEffect(() => {
    handleTaskData();
  }, [handleTaskData]);

  const handleCategoryChange = (value) => {
    setCategory(value);

    setPagination(prev => ({
      ...prev,
      page: 1
    }));
  };

  const handleOpenAddModal = () => {
    setSelectedTask(null);
    setMountModal(true);
    setShowModal(true);
  };

  const handleOpenEditModal = (task) => {
    setSelectedTask(task);
    setMountModal(true);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleModalExited = () => {
    setMountModal(false);
    setSelectedTask(null);
  };

  const handleSaveTask = async (form) => {
    try {
      if (selectedTask) {
        await updateTaskApi(selectedTask._id, form);
      } else {
        await createTaskApi(form);
      }

      handleCloseModal();

      await handleTaskData();

    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteTask = async () => {
    if (!taskToDelete) return;

    const id = taskToDelete._id;

    try {
      await deleteTaskApi(id);

      setDeletingId(id);
      setTaskToDelete(null);

      await new Promise(resolve => setTimeout(resolve, 300));

      setTasks(prev => prev.filter(task => task._id !== id));

      if (tasks.length === 1 && pagination.page > 1) {
        setPagination(prev => ({
          ...prev,
          page: prev.page - 1
        }));
      } else {
        await handleTaskData();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (id, isCompleted) => {
    console.log("Task ID:", id);
    console.log("isCompleted:", isCompleted);

    try {
      const response = await updateTaskApi(id, {
        isCompleted
      });

      console.log("Updated task:", response);

      await handleTaskData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleClearCompleted = async () => {
    try {
      const response = await clearCompletedApi();

      setShowClearModal(false);

      toast.success(
        `${response.deletedCount} completed tasks cleared`
      );

      if (page !== 1) {
        setPagination(prev => ({
          ...prev,
          page: 1
        }));
      } else {
        await handleTaskData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());

      setPagination(prev => ({
        ...prev,
        page: 1
      }));
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);
  return (
    <>
      <div className="task-page-header mb-4">

        <h4 className="task-heading mb-0">My Tasks</h4>

        <ButtonGroup className="task-view-toggle">
          <Button
            variant="outline-secondary"
            active={view === "table"}
            onClick={() => setView("table")}
          >
            <i className="bi bi-list-task me-2" />
            Table
          </Button>

          <Button
            variant="outline-secondary"
            active={view === "board"}
            onClick={() => setView("board")}
          >
            <i className="bi bi-kanban me-2" />
            Board
          </Button>
        </ButtonGroup>

        <Button
          className="task-btn task-add-button"
          onClick={handleOpenAddModal}
        >
          <i className="bi bi-plus-lg me-2" />
          Add Task
        </Button>

      </div>

      <Card className="stats-card">
        <Card.Body>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <Nav
              variant="pills"
              activeKey={category}
              onSelect={handleCategoryChange}
              className="task-tabs mb-4 gap-2"
            >
              {["All", "Personal", "Professional"].map(
                item => (
                  <Nav.Item key={item}>
                    <Nav.Link eventKey={item}>
                      {item === "All" ? "All Tasks" : item}
                    </Nav.Link>
                  </Nav.Item>
                )
              )}
            </Nav>

            <Button
              variant="outline-danger"
              size="sm"
              disabled={clearCompletedLoading}
              onClick={() => setShowClearModal(true)}
            >
              <i className="bi bi-trash me-2" />
              Clear Completed
            </Button>
          </div>

          <InputGroup className="task-search mb-4">
            <InputGroup.Text>
              <i className="bi bi-search" />
            </InputGroup.Text>

            <Form.Control
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search tasks"
            />
          </InputGroup>
          {view === "table" ? (
            <>

              <TaskTable
                tasks={tasks}
                onEdit={handleOpenEditModal}
                onDelete={setTaskToDelete}
                deletingId={deletingId}
                onStatusChange={handleStatusChange}
                completeTaskLoading={taskUpdateLoading}
              />

              <TablePagination
                pagination={pagination}
                setPagination={setPagination}
              />
            </>
          ) : (
            <TaskBoard
              tasks={tasks}
              onStatusChange={handleStatusChange}
            />
          )}
        </Card.Body>
      </Card>

      {mountModal && (
        <TaskModal
          show={showModal}
          onHide={handleCloseModal}
          onExited={handleModalExited}
          onSubmit={handleSaveTask}
          selectedTask={selectedTask}
          loading={taskCreateLoading || taskUpdateLoading}
        />
      )}

      <DeleteModal
        show={Boolean(taskToDelete)}
        onHide={() => setTaskToDelete(null)}
        onConfirm={handleDeleteTask}
        task={taskToDelete}
        loading={taskDeleteLoading}
        error={taskDeleteError}
      />

      <ClearCompletedModal
        show={showClearModal}
        onHide={() => setShowClearModal(false)}
        onConfirm={handleClearCompleted}
        loading={clearCompletedLoading}
      />
    </>
  );
}

export default Tasks;