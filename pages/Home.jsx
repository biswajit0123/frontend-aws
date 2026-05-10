import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Decision App</h1>
      <p style={styles.subtitle}>
        Track your decisions. Learn from your past.
      </p>

      <div style={styles.card}>
        <h2>Create a Decision</h2>
        <p>Add a new decision and track its outcome.</p>
        <Link to="/create">
          <button style={styles.button}>Create</button>
        </Link>
      </div>

      <div style={styles.card}>
        <h2>View Decisions</h2>
        <p>See all your past decisions.</p>
        <Link to="/list">
          <button style={styles.button}>View</button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#f5f7fa",
    fontFamily: "Arial"
  },
  title: {
    fontSize: "40px",
    marginBottom: "10px"
  },
  subtitle: {
    color: "gray",
    marginBottom: "30px"
  },
  card: {
    background: "white",
    padding: "20px",
    margin: "10px",
    borderRadius: "10px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    background: "#4CAF50",
    color: "white",
    cursor: "pointer"
  }
};

export default Home;