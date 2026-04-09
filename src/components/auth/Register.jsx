import { useState } from "react"
import { Link } from "react-router-dom"

export const Register = () => {
    const [user, setUser] = useState({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        password: ""
    })


    const handleRegister = (e) => {
        e.preventDefault()
    }

    return (
        <main>
            <form>
                <div>
                    <h2>Welcome New Manager!</h2>
                    <div>
                        <p>First Name</p>
                        <input type="text" onChange={(e) => {
                            const copy = {...user}
                            copy.first_name = e.target.value
                            setUser(copy)
                        }} placeholder="Enter your first name" required/>
                    </div>

                    <div>
                        <p>Last Name</p>
                        <input type="text" onChange={(e) => {
                            const copy = {...user}
                            copy.last_name = e.target.value
                            setUser(copy)
                        }} placeholder="Enter your last name" required/>
                    </div>

                    <div>
                        <p>Username</p>
                        <input type="text" onChange={(e) => {
                            const copy = {...user}
                            copy.username = e.target.value
                            setUser(copy)
                        }} placeholder="Enter your Username" required/>
                    </div>

                    <div>
                        <p>Email</p>
                        <input type="email" onChange={(e) => {
                            const copy = {...user}
                            copy.email = e.target.value
                            setUser(copy)
                        }} placeholder="Enter your email" required/>
                    </div>

                    <div>
                        <p>Password</p>
                        <input type="password" onChange={(e) => {
                            const copy = {...user}
                            copy.password = e.target.value
                            setUser(copy)
                        }} placeholder="Enter your password" required/>
                    </div>

                <div>
                    <button type="submit" onClick={handleRegister}>Register</button>
                </div>
            <div>
                Already have an account? <Link to={'/login'}>Login!</Link>
            </div>
                </div>
            </form>
        </main>
    )
}