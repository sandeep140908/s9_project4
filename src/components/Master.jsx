import { Link } from "react-router-dom"
import "./styles.css";


function Master() {

    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home" state={{ name: "Sandeep" }}>Home</Link>
                <Link to="/about" state={{ course: "AI&DS" }}>About</Link>
                <Link to="/contact" state={{ course: "AI&DS" }}>Contact</Link>
            </div>
            <br></br>
            <h1>This is the main page u know!!!!</h1>
        </>
    )
}

export default Master