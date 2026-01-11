import "./App.css";
import { Link } from "react-router-dom";
function App() {
  return (
    <>
      <div>Home Page</div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis quis
        adipisci impedit soluta tempore nulla amet ipsam ad rerum libero velit
        similique quos ut, et culpa incidunt, dolorum nobis tempora.
      </p>
      <Link to="/store">Go To Store</Link>
    </>
  );
}

export default App;
