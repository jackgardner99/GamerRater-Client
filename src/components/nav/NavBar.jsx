import { Link } from "react-router-dom"


export const NavBar = () => {
    return (
        <header>
            <div>
                Gamer Rater
            </div>
            <nav>
                <ul>
                    <Link to={"/"}>
                        <li>
                            Map
                        </li>
                    </Link>    
                    <Link to={"/login"}>
                        <li>
                            Login
                        </li>
                    </Link>
                </ul>
            </nav>            
        </header>
    )
}