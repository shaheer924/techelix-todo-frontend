import { useCallback, useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import StatsCard from "../components/task/StatsCard";
import TaskProgress from "../components/task/TaskProgress";
import CategoryOverview from "../components/task/CategoryOverview";
import RecentTasks from "../components/task/RecentTask";
import { dashboardStats, getAllTasks } from "../services/taskService";
import useApi from "../hooks/useApi";

function Dashboard() {
  const { request, loading, error } = useApi(dashboardStats);
  const { request: taskList, loading: taskLoading, error: taskError } = useApi(getAllTasks);
  const [stats, setStats] = useState([
    {
      field: "totalTask",
      name: "Total Tasks",
      count: 0,
      icon: "bi-stack",
      color: "#737373",
      background: "#eeebe5"
    },
    {
      field: "pendingTask",
      name: "Pending",
      count: 0,
      icon: "bi-clock",
      color: "#d58b2b",
      background: "#fff2dd"
    },
    {
      field: "completedTask",
      name: "Completed",
      count: 0,
      icon: "bi-check-circle",
      color: "#26966b",
      background: "#e6f5ec"
    },
    {
      field: "overDueTask",
      name: "Overdue",
      count: 0,
      icon: "bi-exclamation-circle",
      color: "#dc6262",
      background: "#fde9e9"
    }
  ]);

  const [categories, setCategories] = useState([
    {
      field: "personalTask",
      name: "Personal",
      count: 0,
      icon: "bi-person",
      color: "#d58b2b"
    },
    {
      field: "professionalTask",
      name: "Professional",
      count: 0,
      icon: "bi-briefcase",
      color: "#75b5c5"
    }
  ]);

  const [recentTasks, setRecentTasks] = useState([]);

  const [progress, setProgress] = useState({
    "totalTask": 0,
    "completedTask": 0
  })

  const handleStatsData = useCallback(async () => {
    try {
      const response = await request();
      setStats(prev => prev.map(dt => ({
        ...dt,
        count: response[dt.field] ?? 0
      })));

      setCategories(prev => prev.map(dt => ({
        ...dt,
        count: response[dt.field] ?? 0
      })));

      setProgress({
        totalTask: response?.totalTask ?? 0,
        completedTask: response?.completedTask ?? 0
      });
    } catch (error) {
      console.log(error)
    }
  }, [request]);

  const handleTaskData = useCallback(async () => {
    try {
      const response = await taskList({
        isPaginated: true,
        page: 1,
        limit: 5
      });

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      setRecentTasks(
        response.data.map(dt => ({
          ...dt,
          status: dt.isCompleted
            ? "Completed"
            : dt.dueDate && new Date(dt.dueDate) < today
              ? "Overdue"
              : "Pending"
        }))
      );
    } catch (error) {
      console.log(error)
    }
  }, [taskList])

  useEffect(() => {
    handleStatsData();
  }, []);

  useEffect(() => {
    handleTaskData();
  }, []);

  return (
    <>
      <Row className="g-3">
        {stats.map((dt) => (
          <Col xs={12} sm={6} xl={3} key={dt.name}>
            <StatsCard {...dt} />
          </Col>
        ))}
      </Row>

      <Row className="g-3 mt-2">
        <Col xs={12} lg={6}>
          <TaskProgress total={progress?.totalTask} completed={progress?.completedTask} />
        </Col>

        <Col xs={12} lg={6}>
          <CategoryOverview
            categories={categories}
            total={progress?.totalTask}
          />
        </Col>
      </Row>

      <Row className="mt-4">
        <Col xs={12}>
          <RecentTasks tasks={recentTasks} />
        </Col>
      </Row>
    </>
  );
}

export default Dashboard;