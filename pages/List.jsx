import { useEffect, useState } from "react";
import {getPost}  from '../internalApi.js'

function List() {
  const [data, setData] = useState([]);
useEffect(() => {
  const fetchData = async () => {
    const res = await getPost();
    setData(res.decisions || []);
  };

  fetchData();
}, []);


  return (
    <div style={styles.container}>
      <h2>All Decisions</h2>

      { data  && data.map((item, i) => (
        <div key={i} style={styles.card}>
          <p><b>Situation:</b> {item.situation}</p>
          <p><b>Tags:</b> {item.tags?.join(", ")}</p>
          <p><b>Options:</b> {item.options?.join(", ")}</p>
          <p><b>Chosen:</b> {item.chosenOption}</p>
          <p><b>Score:</b> {item.outcomeScore}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  card: {
    width: "300px",
    background: "white",
    padding: "15px",
    margin: "10px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};

export default List;