
import { Container, TextField, Button, Typography } from "@mui/material";
import api from "../services/api";
export default function Login(){
  const submit=async(e)=>{
    e.preventDefault();
    const r=await api.post("/auth/login",{
      email:e.target.email.value,
      password:e.target.password.value
    });
    localStorage.setItem("token",r.data.token);
    localStorage.setItem("user",JSON.stringify(r.data.user));
    window.location.reload();
  };
  return (
    <Container maxWidth="sm" sx={{mt:10}}>
      <Typography variant="h4">Login</Typography>
      <form onSubmit={submit}>
        <TextField fullWidth name="email" label="Email" margin="normal"/>
        <TextField fullWidth name="password" type="password" label="Password" margin="normal"/>
        <Button fullWidth type="submit" variant="contained">Login</Button>
      </form>
    </Container>
  );
}
