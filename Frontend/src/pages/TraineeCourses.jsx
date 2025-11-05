import { Link } from "react-router-dom";

export default function TraineeCourses() {
  return (
    <div className="container py-5">
      <h2 className="mb-4">My Courses</h2>

      <div className="p-3 shadow card">
        <h5 className="mb-3">Subscribed Sports</h5>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Football with Coach Ahmed</li>
          <li className="list-group-item">Swimming with Coach Sara</li>
          <li className="list-group-item">Tennis with Coach Mona</li>
        </ul>
      </div>
      

      <Link to="/trainee" className="mt-3 btn btn-dark">
         Back to Dashboard
      </Link>
    </div>
  );
}
