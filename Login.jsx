function Login() {
  return (
    <div style={container}>

      <div style={card}>

        <h1>Student Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
          style={input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={input}
        />

        <button style={button}>
          Login
        </button>

      </div>

    </div>
  )
}

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#0f172a",
}

const card = {
  background: "white",
  padding: "40px",
  borderRadius: "20px",
  width: "350px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
}

const input = {
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid gray",
}

const button = {
  padding: "15px",
  border: "none",
  background: "#38bdf8",
  color: "white",
  borderRadius: "10px",
  cursor: "pointer",
}

export default Login