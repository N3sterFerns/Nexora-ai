import React from 'react'
import "../styles/login.scss"


const Header = () => {
  return (
    <header className="header">
                <div className="header-left">
                    <div className="logo-icon">
                        <span className="material-symbols-outlined">auto_awesome</span>
                    </div>
                    <h2 className="logo-text">NexusPulse</h2>
                </div>

                <div className="header-right">
                    <button className="register-btn">Github</button>
                </div>
            </header>
  )
}

export default Header