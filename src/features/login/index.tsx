import React from "react";

const Login = () => {
  return (
    <div>
      <h2>Login</h2>
      <label>
        Username:
        <input type="text" value={"username"} />
      </label>
      <br />
      <label>
        Password:
        <input type="password" value={"password"} />
      </label>
      <br />
      <button>Login</button>
    </div>
  );
};

export default Login;
