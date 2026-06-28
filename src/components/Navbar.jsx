import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";
import { toast } from "react-toastify";
import { auth } from "../config/firestore";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    toast.success("Logged Out Successfully");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">

        <h3 className="navbar-brand mb-0">
          <i className="bi bi-check2-square me-2"></i>
          Smart Todo
        </h3>

        <div className="d-flex align-items-center">

          <span className="text-white me-3">
            <i className="bi bi-person-circle me-1"></i>
            {auth.currentUser?.email}
          </span>

          <button
            className="btn btn-light"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;