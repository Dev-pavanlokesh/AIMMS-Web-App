import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/navbar";
import {
  TextField,
  Button,
  Typography,
  Card
} from "@mui/material";

export default function Dashboard() {
  const [form, setForm] = useState({
    code: "",
    name: "",
    credits: "",
    maxSeats: ""
  });
  const [courses, setCourses] = useState([]);
  const [requests, setRequests] = useState([]);

  const load = async () => {
    const c = await api.get("/courses/branch");
    const r = await api.get("/requests");
    setCourses(c.data);
    setRequests(r.data);
  };

  useEffect(() => {
    load();
  }, []);

  const addCourse = async () => {
    await api.post("/courses", {
      code: form.code,
      name: form.name,
      credits: Number(form.credits),
      maxSeats: Number(form.maxSeats)
    });
    setForm({ code: "", name: "", credits: "", maxSeats: "" });
    load();
  };

  const updateStatus = async (id, status) => {
    await api.patch("/requests/" + id, { status });
    load();
  };

  const courseRequests = (courseId) =>
    requests.filter(
      (r) =>
        r.course &&
        r.course._id === courseId &&
        r.student !== null   // 🔥 SAFETY CHECK
    );

  return (
    <>
      <Navbar />
      <Typography variant="h4" sx={{ m: 2 }}>
        Professor Dashboard
      </Typography>

      <Card sx={{ m: 2, p: 2 }}>
        <TextField
          label="Course Code"
          fullWidth
          margin="dense"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <TextField
          label="Course Name"
          fullWidth
          margin="dense"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <TextField
          label="Credits"
          fullWidth
          margin="dense"
          type="number"
          value={form.credits}
          onChange={(e) => setForm({ ...form, credits: e.target.value })}
        />
        <TextField
          label="Max Seats"
          fullWidth
          margin="dense"
          type="number"
          value={form.maxSeats}
          onChange={(e) => setForm({ ...form, maxSeats: e.target.value })}
        />
        <Button variant="contained" onClick={addCourse}>
          Add Course
        </Button>
      </Card>

      {courses.map((c) => (
        <Card key={c._id} sx={{ m: 2, p: 2 }}>
          <Typography variant="h6">
            {c.code} – {c.name}
          </Typography>
          <Typography>
            Credits: {c.credits} | Seats: {c.filledSeats}/{c.maxSeats}
          </Typography>

          {courseRequests(c._id).length === 0 && (
            <Typography>No valid registrations</Typography>
          )}

          {courseRequests(c._id).map((r) => (
            <div key={r._id}>
              <Typography>
                {r.student?.name} ({r.student?.email}) — {r.status}
              </Typography>

              {r.status === "pending" && (
                <>
                  <Button
                    onClick={() => updateStatus(r._id, "approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    color="error"
                    onClick={() => updateStatus(r._id, "rejected")}
                  >
                    Reject
                  </Button>
                </>
              )}
            </div>
          ))}
        </Card>
      ))}
    </>
  );
}
