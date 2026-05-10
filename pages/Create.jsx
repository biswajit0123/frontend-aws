import { useState } from "react";
import { createPost } from "../internalApi.js";
function Create() {
  const [form, setForm] = useState({
    situation: "",
    tags: "",
    options: "",
    chosenOption: "",
    outcomeScore: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await createPost(form);
    console.log(res)

  
  };

  return (
    <div style={styles.container}>
      <h2>Create Decision</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input name="situation" value={form.situation} placeholder="Situations" onChange={handleChange} style={styles.input} />

        <input name="tags" value={form.tags} placeholder="Tags (comma separated)" onChange={handleChange} style={styles.input} />

        <input name="options" value={form.options} placeholder="Options (comma separated)" onChange={handleChange} style={styles.input} />

        <input name="chosenOption" value={form.chosenOption} placeholder="Chosen Option" onChange={handleChange} style={styles.input} />

        <input name="outcomeScore" value={form.outcomeScore} placeholder="Score (-2 to 2)" onChange={handleChange} style={styles.input} />

        <button type="submit" style={styles.button}>Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "50px"
  },
  form: {
    width: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  button: {
    padding: "10px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Create;