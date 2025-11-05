import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  return (
    <>
      <Navbar user={user} />
      <div className="container py-5">
        <h2 className="mb-4">User Profile</h2>
        {user ? (
          <div className="p-3 shadow card">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        ) : (
          <div className="alert alert-warning">No user data found.</div>
        )}
      </div>
    </>
  );
}
