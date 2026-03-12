import React from 'react'
import Header from '../components/Header'
import "../styles/register.scss"

const Register = () => {
    return (
        <div className='register-con'>
            <div className="layout">

                <div className="layout-container">

                    <Header/>

                    <main className="main-reg-con">

                        <div className="auth-container">

                            <div className="auth-title">
                                <h1>Create Account</h1>
                                <p>Join us to get started with THEME_2. Registration is quick and easy.</p>
                            </div>

                            <form>

                                <div className="form-group">
                                    <label>Username</label>
                                    <input type="text" placeholder="Choose a unique username" />
                                </div>

                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="name@company.com" />
                                </div>

                                <div className="form-group">
                                    <label>Password</label>

                                    <div className="password-field">
                                        <input type="password" placeholder="Create a strong password" />
                                        <button type="button">
                                            <span className="material-symbols-outlined">visibility</span>
                                        </button>
                                    </div>
                                </div>

                                <button className="submit-btn">Sign Up</button>

                            </form>

                            <div className="auth-footer">
                                <p>
                                    Already have an account?
                                    <a href="#">Log in here</a>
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