import { Link } from "react-router-dom";

export default function TraineeSports() {
  return (
    <div className="container py-5">
      <h2 className="mb-4 text-success">My Sports</h2>

      <div className="row">
        <div className="mb-3 col-md-4">
          <div className="border-0 shadow card">
            <div className="card-body">
              <h5 className="card-title"> Football</h5>
              <p className="card-text">With Coach Ahmed</p>
            </div>
          </div>
        </div>

        <div className="mb-3 col-md-4">
          <div className="border-0 shadow card">
            <div className="card-body">
              <h5 className="card-title"> Swimming</h5>
              <p className="card-text">With Coach Sara</p>
            </div>
          </div>
        </div>

        <div className="mb-3 col-md-4">
          <div className="border-0 shadow card">
            <div className="card-body">
              <h5 className="card-title"> Tennis</h5>
              <p className="card-text">With Coach Mona</p>
            </div>
          </div>
        </div>
      </div>

      <Link to="/trainee" className="mt-3 btn btn-dark"> Back</Link>
    </div>
  );
}
