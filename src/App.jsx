import { Routes, Route, Link } from "react-router-dom";
import Create from "../pages/Create";
import List from "../pages/List";
import Home from "../pages/Home";
function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Decision App</h1>

     

      <Routes>
        <Route path="/" element={<Home  />} />
          <Route path="/create" element={<Create  />} />
        <Route path="/list" element={<List />} />
      </Routes>
    </div>
  );
}

export default App;