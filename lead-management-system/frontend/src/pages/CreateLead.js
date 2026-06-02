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

  <div className="container mt-5">

    <div className="row justify-content-center">

      <div className="col-md-6">

        <div className="card p-4 shadow">

          <h2 className="mb-4 text-center">
            Create Lead
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Phone"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Source"
              value={source}
              onChange={(e) =>
                setSource(e.target.value)
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Status"
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            />

            <textarea
              className="form-control mb-3"
              placeholder="Notes"
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
            />

            <button
              className="btn btn-success w-100"
              type="submit"
            >
              Create Lead
            </button>

          </form>

        </div>

      </div>

    </div>

  </div>

);

}

export default CreateLead;