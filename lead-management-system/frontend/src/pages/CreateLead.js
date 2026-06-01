import { useState } from "react";

import api from "../services/api";

function CreateLead() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] =
    useState("");

  const [source, setSource] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token =
        localStorage.getItem("token");

      await api.post(
        "/leads/create",
        {
          name,
          email,
          phone,
          source,
          status,
          notes
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      alert("Lead created");

    } catch (err) {

      console.log(err);

      alert("Failed to create lead");

    }

  };

  return (

    <div>

      <h1>Create Lead</h1>

      <form onSubmit={handleSubmit}>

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
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
        />

        <br /><br />

        <input
          type="text"
          placeholder="Source"
          value={source}
          onChange={(e) =>
            setSource(e.target.value)
          }
        />

        <br /><br />

        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        />

        <br /><br />

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) =>
            setNotes(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Create Lead
        </button>

      </form>

    </div>

  );

}

export default CreateLead;