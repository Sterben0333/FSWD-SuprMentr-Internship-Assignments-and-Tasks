import { useState } from "react";
import "../App.css";

export default function SignupForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
        form.password
      )
    ) {
      newErrors.password =
        "Weak password (8+ chars, uppercase, number, special char)";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      alert("Signup successful 🚀");
      setForm({ email: "", password: "", confirmPassword: "" });
      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className = "auth-container">
      <form className = "auth-card" onSubmit = {handleSubmit}>
        <h2> Create Account </h2>
        <p className="subtitle"> Join us and start your journey </p>

        
        <div className = "input-field">
          <input
            type = "text"
            name = "email"
            placeholder=" "
            value = {form.email}
            onChange ={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          <label> Email </label>
          {errors.email && <span>{errors.email}</span>}
        </div>

        
        <div className = "input-field">
          <input
            type={showPassword ? "text" : "password"}
            name = "password"
            placeholder = " "
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          <label> Password </label>

          <button
            type = "button"
            className = "toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>

          {errors.password && <span>{errors.password}</span>}
        </div>

       
        <div className = "input-field">
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder=" "
            value={form.confirmPassword}
            onChange = {(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value,
              })
            }
          />
          <label>Confirm Password</label>
          {errors.confirmPassword && (
            <span>{errors.confirmPassword}</span>
          )}
        </div>

        <button className = "primary-btn"> Sign Up </button>

        <p className = "login-text">
          Already have an account? <span> Login </span>
        </p>
      </form>
    </div>
  );
}