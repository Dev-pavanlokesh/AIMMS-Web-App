import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/navbar";
import { Typography, Card, Button } from "@mui/material";

export default function Dashboard() {
  const [reqs, setReqs] = useState([]);

  const load = async () => {
    const r = await api.get("/requests");
    setReqs(r.data);
  };

  useEffect(() => {
    load();
  }, []);

  const del = async (id) => {
    await api.delete("/requests/" + id);
    load();
  };

  return (
    <>
      <Navbar />
      <Typography variant="h4" sx={{ m: 2 }}>
        Admin Dashboard
      </Typography>

      {reqs
        .filter((r) => r.student !== null && r.course !== null) // 🔥 SAFETY
        .map((r) => (
          <Card key={r._id} sx={{ m: 2, p: 2 }}>
            <Typography>
              Student: {r.student?.name} ({r.student?.email})
            </Typography>
            <Typography>
              Course: {r.course?.code} – {r.course?.name}
            </Typography>
            <Typography>
              Status: {r.status}
            </Typography>
            <Button color="error" onClick={() => del(r._id)}>
              Delete Request
            </Button>
          </Card>
        ))}

      {reqs.filter((r) => r.student !== null && r.course !== null).length === 0 && (
        <Typography sx={{ m: 2 }}>
          No valid requests available
        </Typography>
      )}
    </>
  );
}
