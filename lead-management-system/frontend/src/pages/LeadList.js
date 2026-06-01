import { useEffect, useState }
from "react";

import api from "../services/api";

function LeadList() {

  const [leads, setLeads] = useState([]);

  useEffect(() => {

    fetchLeads();

  }, []);

  const fetchLeads = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await api.get(
        "/leads",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      setLeads(response.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div>

      <h1>Lead List</h1>

      <table border="1">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {
            leads.map((lead) => (

              <tr key={lead.id}>

                <td>{lead.name}</td>

                <td>{lead.email}</td>

                <td>{lead.status}</td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  );

}

export default LeadList;