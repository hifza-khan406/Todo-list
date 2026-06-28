import { Link,useNavigate } from "react-router-dom";
import {useState} from "react";
import { signupUser } from "../services/authService";
import { toast } from "react-toastify";
function Signup() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  password: "",
});
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const result = await signupUser(
      formData.email,
      formData.password
    );

    console.log(result.user);

toast.success("Account Created Successfully");
    navigate("/dashboard");
  } catch (error) {
    console.log(error.message);
   toast.error(error.message);
  }
};
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ width: "420px" }}>
        <h2 className="text-center mb-4">Create Account</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>

            <input
              type="text"
              name="fullName"
              className="form-control"
              placeholder="Enter your full name"
                value={formData.fullName}
  onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
                value={formData.email}
  onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
                value={formData.password}
  onChange={handleChange}
            />
          </div>

          <button type ="submit" className="btn btn-primary w-100">
            Create Account
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;