import React from 'react'
import "../styles/login.scss"
import Header from '../components/Header'
import Footer from '../components/Footer'

const Login = () => {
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

                        <form>

                            <div className="form-group">
                                <label>Username or Email</label>
                                <input type="text" placeholder="Enter your username"/>
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <input type="password" placeholder="Enter your password"/>
                            </div>

                            <div className="form-options">
                                <label>
                                    <input type="checkbox"/>
                                        Remember Me
                                </label>
                                <a href="#">Forgot Password?</a>
                            </div>

                            <button className="signin-btn">Sign In</button>

                        </form>

                        <div className="signup">
                            Don't have an account?
                            <a href="#">Create an account</a>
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