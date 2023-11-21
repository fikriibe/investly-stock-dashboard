import { userAccountService } from "@infra/services";
import React from "react";

const Login = () => {
  const { mutate } = userAccountService.login.mutation();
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
      <button onClick={() => mutate({ password: "", username: "" })}>
        Login
      </button>
    </div>
  );
};

export default Login;
