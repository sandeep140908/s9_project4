import "./styles.css";
import { Link, useLocation } from "react-router-dom";

function About() {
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
            <h1>This is About page</h1>
            <h4>Welcome to the about page</h4>
            <p>Im belongs to ------ {location.state?.course }</p>
        </>
    )
}

export default About