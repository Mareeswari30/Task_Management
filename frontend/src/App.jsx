import { useEffect, useState } from "react";
import axios from "axios";
import { AppBar, Toolbar, Typography, Grid, Card, CardContent, Button, TextField, MenuItem, Checkbox } from "@mui/material";
import dayjs from "dayjs";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", priority: "Medium", dueDate: "" });

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async () => {
    await axios.post(API, newTask);
    setNewTask({ title: "", priority: "Medium", dueDate: "" });
    fetchTasks();
  };

  const toggleComplete = async (task) => {
    await axios.put(`${API}/${task._id}`, { completed: !task.completed });
    fetchTasks();
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <>
      <AppBar position="static">
        <Toolbar><Typography variant="h6">Task Dashboard</Typography></Toolbar>
      </AppBar>

      <Grid container spacing={2} padding={2}>
        {/* Stats */}
        <Grid item xs={12} sm={6} md={3}>
          <Card><CardContent><Typography variant="h6">Total Tasks</Typography><Typography>{tasks.length}</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card><CardContent><Typography variant="h6">Completed</Typography><Typography color="green">{completedCount}</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card><CardContent><Typography variant="h6">Pending</Typography><Typography color="red">{pendingCount}</Typography></CardContent></Card>
        </Grid>
      </Grid>

      {/* Add Task */}
      <Grid container spacing={2} padding={2}>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Task Title" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} />
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField select fullWidth label="Priority" value={newTask.priority}
            onChange={e => setNewTask({ ...newTask, priority: e.target.value })}>
            <MenuItem value="High">High</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Low">Low</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField fullWidth type="date" value={newTask.dueDate}
            onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} />
        </Grid>
        <Grid item xs={12} sm={2}>
          <Button variant="contained" fullWidth onClick={addTask}>Add</Button>
        </Grid>
      </Grid>

      {/* Task List */}
      <Grid container spacing={2} padding={2}>
        {tasks.map(task => (
          <Grid key={task._id} item xs={12} sm={6} md={4}>
            <Card style={{ borderLeft: `5px solid ${
              task.priority === "High" ? "red" : task.priority === "Medium" ? "orange" : "green"
            }` }}>
              <CardContent>
                <Typography variant="h6" style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                  {task.title}
                </Typography>
                <Typography variant="body2">Priority: {task.priority}</Typography>
                <Typography variant="body2">Due: {task.dueDate ? dayjs(task.dueDate).format("MMM D, YYYY") : "N/A"}</Typography>
                <Checkbox checked={task.completed} onChange={() => toggleComplete(task)} /> Mark Complete
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default App;

