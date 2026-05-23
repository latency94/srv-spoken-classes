function Signup() {
  return (
    <div style={container}>

      <div style={card}>

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Full Name"
          style={input}
        />

        <input
          type="email"
          placeholder="Email"
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          style={input}
        />

        <button style={button}>
          Signup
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
  background: "#38bdf8",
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
  background: "#0f172a",
  color: "white",
  borderRadius: "10px",
  cursor: "pointer",
}

export default Signup