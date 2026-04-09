import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { getManagerByEmailAndPassword } from "../../services/managerService"

export const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault()

        getManagerByEmailAndPassword(email, password).then((foundUsers) => {
            if (foundUsers.length === 1) {
                const user = foundUsers[0]
                console.log(user)
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        id: user.id,

                    })
                )
                navigate("/")
            } else {
                window.alert("Invalid login")
            }
        })
    }


    return (
        <main>
            <section>
                <form>
                    <div>
                        <h2>Player Sign In</h2>
                                <div>
                                    <p>Email</p>
                                    <input 
                                    type="email" 
                                    value={email} 
                                    onChange={(event) => {setEmail(event.target.value)}}
                                    placeholder="Email Address"
                                    required
                                    autoFocus/>
                                </div>
                                <div>
                                    <p>Password</p>
                                    <input 
                                    type="password" 
                                    value={password} 
                                    onChange={(event) => {setPassword(event.target.value)}}
                                    placeholder="Password"
                                    required
                                    autoFocus/>
                                </div>
                            <section>
                        <div>
                            <button onClick={handleLogin}>Sign In</button>
                        </div>
                    </section>
                    <div>
                        Don't have an account? <Link to={'/register'}><a>Register!</a></Link>
                    </div>
                    </div>
                </form>
            </section>
        </main>
    )
}