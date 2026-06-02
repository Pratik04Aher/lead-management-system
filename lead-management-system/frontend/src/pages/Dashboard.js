import { Link } from "react-router-dom";

function Dashboard() {

  return (

  <div className="container mt-5">

    <h1 className="mb-4">
      Dashboard
    </h1>

    <div className="d-flex gap-3">

      <Link
        className="btn btn-primary"
        to="/leads"
      >
        View Leads
      </Link>

      <Link
        className="btn btn-success"
        to="/create-lead"
      >
        Create Lead
      </Link>

    </div>

  </div>

);

}

export default Dashboard;