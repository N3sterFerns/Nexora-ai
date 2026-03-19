import React, { useState } from 'react'
import "../styles/login.scss"
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link, Navigate, useNavigate } from 'react-router'
import Input from '../components/Input'
import { useAuth } from '../hooks/useAuth'
import { useSelector } from 'react-redux'
import InputPassword from '../components/InputPassword'

const Login = () => {
    const navigate = useNavigate()
    const user = useSelector((state)=> state.auth.user)
    const [loginLoading, setLoginLoading] = useState(false)

    const [handleLoginDetails, sethandleLoginDetails] = useState({
        emailOrUsername: "",
        password: ""
    })

    const {handleLogin} = useAuth()
    


    const handleLogins = async (e)=>{
        e.preventDefault()
        setLoginLoading(true)
        await handleLogin(handleLoginDetails)
        setLoginLoading(false)
        navigate("/")

        sethandleLoginDetails({
            emailOrUsername: "",
            password: ""
        })
    }

    if(user){
        return <Navigate to={"/"} replace/>
    }
    
    return (
        <div className="app">
            
            <Header/>
            <main className="main">
                <div className="login-container">

                    <div className="promo gradient-mesh">
                        <div className="promo-content">
                            <div className="promo-icon">
                                <span className="material-symbols-outlined">rocket_launch</span>
                            </div>

                            <h2>Empower your digital experience.</h2>
                            <p>
                                Join over 10,000+ professionals managing their workflow with NexusPulse.
                            </p>
                        </div>
                    </div>

                    <div className="login-form">
                        <div className="login-header">
                            <h1>Welcome Back</h1>
                            <p>Please enter your details to access your account.</p>
                        </div>

                        <form onSubmit={handleLogins}>
                            
                            <Input title='Email or Username' id='emailOrUsername' placeholder='Enter Email or Username' setUserDetails={sethandleLoginDetails} />
                            <InputPassword setHandleUserDetails={sethandleLoginDetails} value={handleLoginDetails.password}/>
                            <div className="form-options">
                                <label>
                                    <input type="checkbox"/>
                                        Remember Me
                                </label>
                                <a href="#">Forgot Password?</a>
                            </div>

                            <button className="signin-btn" disabled={loginLoading}>
                                {loginLoading ? (
                                    <svg width={25} height={25} fill="hsl(194, 82%, 58%)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" type="rotate" dur="0.75s" values="0 12 12;360 12 12" repeatCount="indefinite" /></path></svg>
                                ): (
                                    <span>Log In</span>
                                )}
                            </button>

                        </form>

                        <div className="signup">
                            Don't have an account?
                            <Link to={"/register"}>Create an account</Link>
                        </div>

                        <div className="divider">
                            <span>Or login with</span>
                        </div>

                        <div className="social-buttons">
                            <button className="google-btn">Google</button>
                            <button className="facebook-btn">Facebook</button>
                        </div>

                    </div>

                </div>
            </main>

            <Footer/>
        </div>
    )
}

export default Login