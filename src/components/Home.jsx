import "./styles.css";
import { Link, useLocation } from "react-router-dom";

function Home() {
    const location = useLocation();
  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <br></br>
        <h1>This is home page</h1>
        <h4>hello everyone i am {location.state?.name}</h4>
    </>
  )
}

export default Home