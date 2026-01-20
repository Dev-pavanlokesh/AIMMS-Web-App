import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/navbar";
import {
  Card,
  CardContent,
  Button,
  Typography,
  Snackbar
} from "@mui/material";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [requests, setRequests] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const c = await api.get("/courses/branch");
    const r = await api.get("/requests/student");
    setCourses(c.data);
    setRequests(r.data);
  };

  useEffect(() => {
    load();
  }, []);

  const getRequest = (id) =>
    requests.find((r) => r.course._id === id);

  const register = async (id) => {
    try {
      await api.post("/requests", { course: id });
      setMsg("Successfully registered");
    } catch (e) {
      setMsg(e.response.data.msg);
    }
    load();
  };

  return (
    <>
      <Navbar />
      <Typography variant="h4" sx={{ m: 2 }}>
        Student Dashboard
      </Typography>

      {courses.map((c) => {
        const req = getRequest(c._id);
        const full = c.filledSeats >= c.maxSeats;

        return (
          <Card key={c._id} sx={{ m: 2 }}>
            <CardContent>
              <Typography variant="h6">
                {c.code} – {c.name}
              </Typography>
              <Typography>
                Credits: {c.credits}
              </Typography>
              <Typography>
                Seats: {c.filledSeats}/{c.maxSeats}
              </Typography>

              {!req && !full && (
                <Button variant="contained" onClick={() => register(c._id)}>
                  Register
                </Button>
              )}

              {full && !req && (
                <Typography color="error">
                  Course Full
                </Typography>
              )}

              {req && (
                <Typography>Status: {req.status}</Typography>
              )}
            </CardContent>
          </Card>
        );
      })}

      <Snackbar
        open={!!msg}
        autoHideDuration={3000}
        message={msg}
        onClose={() => setMsg("")}
      />
    </>
  );
}
