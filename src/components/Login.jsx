import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [ userName, setUserName ] = useState("");
    const [ password, setPassword ] = useState("");
    const navigate = useNavigate();

    function handleUserNameChange(event) {
        

        setUserName(event.target.value);
        console.log(userName);
    }
    function handlePassword(event) {
        setPassword(event.target.value);
        console.log(password);
    }
      function displayName() {
        console.log(userName)
        if (userName === "sai" && password === "1234") {
          navigate("/Dashboard");
        } else {
          return console.log("user not found");
        }
      }
    return (
        <>
            <h1> Log in Page</h1>
            <label>Log in </label>
            <input
                type="text"
                placeholder="Enter username"
                value={userName}
                onChange={handleUserNameChange}
            ></input>
            <label>password</label>
            <input
                type="password"
                placeholder="Enter your password"
                onChange={handlePassword}
            ></input>
            <button onClick={displayName}></button>
        </>
    );
}

export default Login;
