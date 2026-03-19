import React from 'react'

const Input = ({type="text", id="username", title="name", placeholder="", setUserDetails}) => {

    const handleUserDetails = (e)=>{
        const val = e.target.value;
        setUserDetails((prev)=> ({...prev, [id]: val}))
    }

    return (
        <div  className="form-group">
            <label>{title}</label>
            <input onChange={handleUserDetails} value={setUserDetails.id} type="text" placeholder={placeholder} />
        </div>
    )
}

export default Input