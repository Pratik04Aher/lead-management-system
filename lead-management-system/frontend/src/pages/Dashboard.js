import { Link } from "react-router-dom";

function Dashboard() {

  return (

    <div>

      <h1>Dashboard</h1>

      <Link to="/leads">
        View Leads
      </Link>

      <br />
      <br />

      <Link to="/create-lead">
        Create Lead
      </Link>

    </div>

  );

}

export default Dashboard;