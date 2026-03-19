import React, { useState } from 'react'
import Header from '../components/Header'
import "../styles/register.scss"
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Input from '../components/Input'
import InputPassword from '../components/InputPassword'

const Register = () => {

    const [handleUserDetails, setHandleUserDetails] = useState({
        username: "",
        email: "",
        password: ""
    })

    const [registerLoading, setRegisterLoading] = useState(false)

    const navigate = useNavigate()



    const { handleRegister } = useAuth()


    const handleRegisterSubmit = async (e) => {
        e.preventDefault()
        setRegisterLoading(true)
        await handleRegister(handleUserDetails)
        setRegisterLoading(false)
        navigate("/")
        setHandleUserDetails({
            username: "",
            email: "",
            password: ""
        })
    }



    return (
        <div className='register-con'>
            <div className="layout">

                <div className="layout-container">

                    <Header />

                    <main className="main-reg-con">

                        <div className="auth-container">

                            <div className="auth-title">
                                <h1>Create Account</h1>
                                <p>Join us to get started with THEME_2. Registration is quick and easy.</p>
                            </div>

                            <form onSubmit={handleRegisterSubmit}>

                                <Input title='Username' id='username' placeholder='Enter a Unique Username' setUserDetails={setHandleUserDetails} />
                                <Input title='Email Address' id='email' placeholder='Enter Your Email' setUserDetails={setHandleUserDetails} />

                                <InputPassword setHandleUserDetails={setHandleUserDetails} value={handleUserDetails.password} />

                                <button className="submit-btn">
                                    {registerLoading ? (
                                        <svg width={25} height={25} fill="hsl(194, 82%, 58%)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" type="rotate" dur="0.75s" values="0 12 12;360 12 12" repeatCount="indefinite" /></path></svg>
                                    ) : (
                                        <span>Create Account</span>
                                    )}
                                </button>

                            </form>

                            <div className="auth-footer">
                                <p>
                                    Already have an account?
                                    <Link to={"/login"}>Log in here</Link>
                                </p>
                            </div>

                            <div className="social-login">

                                <div className="divider">
                                    <span>OR CONTINUE WITH</span>
                                </div>

                                <div className="social-buttons">

                                    <button>
                                        <svg width="20" height="20" viewBox="0 0 24 24">
                                            <path d="M22.56 12.25..." fill="currentColor"></path>
                                        </svg>
                                        <span>Google</span>
                                    </button>

                                    <button>
                                        <svg width="20" height="20" viewBox="0 0 24 24">
                                            <path d="M12 .297c-6.63..." fill="currentColor"></path>
                                        </svg>
                                        <span>GitHub</span>
                                    </button>

                                </div>

                            </div>

                        </div>

                    </main>

                    <footer className="footer">
                        <p>© 2024 THEME_2 Inc. All rights reserved.</p>
                    </footer>

                </div>

            </div>
        </div>
    )
}

export default Register