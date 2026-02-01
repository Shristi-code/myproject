import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Student Management System</h1>

      <p style={{ marginTop: "20px" }}>
        This system helps students and teachers manage academic activities
        efficiently.
      </p>

      <div style={{ marginTop: "30px" }}>
        <Link to="/login">
          <button style={{ marginRight: "15px" }}>Login</button>
        </Link>

        <Link to="/signup">
          <button>Signup</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;