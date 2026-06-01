import { useState } from "react";

import api from "../services/api";

function Register() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [role, setRole] =
    useState("Manager");

  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/auth/register",
        {
          name,
          email,
          password,
          role
        }
      );

      alert("Registration successful");

    } catch (err) {

      console.log(err);

      alert("Registration failed");

    }

  };

  return (

    <div>

      <h1>Register Page</h1>

      <form onSubmit={handleRegister}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br /><br />

        <select
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        >

          <option value="Manager">
            Manager
          </option>

          <option value="Agent">
            Agent
          </option>

        </select>

        <br /><br />

        <button type="submit">
          Register
        </button>

      </form>

    </div>

  );

}

export default Register;