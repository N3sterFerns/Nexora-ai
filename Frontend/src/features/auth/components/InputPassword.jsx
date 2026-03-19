import React, { useState } from 'react'

const InputPassword = ({ setHandleUserDetails, value }) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
        setShowPassword(!showPassword);
    };
    return (
        <div className="form-group">
            <label>Password</label>

            <div className="password-field">
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    onChange={(e) => setHandleUserDetails((prev) => ({ ...prev, password: e.target.value }))}
                    value={value}
                />

                <button type="button" onClick={togglePassword}>
                    <span className="material-symbols-outlined">
                        {showPassword ? "visibility_off" : "visibility"}
                    </span>
                </button>
            </div>

        </div>
    )
}

export default InputPassword