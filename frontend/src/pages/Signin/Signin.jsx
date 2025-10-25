import { useState } from "react";
import CustomForm from "../../components/CustomForm/CustomForm";
import Button from "../../components/Button/Button";
import "./Signin.css";
import { makePOSTrequest } from "../../utils/api";
import { useDispatch } from "react-redux";
import { login } from "../../redux/user/userSlice";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitData = async (e) => {
    e.preventDefault();
    const res = await makePOSTrequest("http://localhost:5000/users/signin", {
      email,
      password,
    });

    // Save the token coming back from the backend only if the status code is 200
    if (res.status === 200) {
      localStorage.setItem("token", res.token);

      dispatch(
        login({
          username: res.username,
        })
      );

      setTimeout(() => {
        // Redirect to the desired route after 2 seconds
        navigate("/");
      }, 2000);
    }
    setMessage(res.message);
  };

  return (
    <div className="signin-container">
      <div className="signin-form">
        <div className="form-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your account to continue</p>
        </div>

        {message && (
          <div className={`message ${message.includes('success') || message.includes('Success') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <CustomForm>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <CustomForm.Email
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <CustomForm.Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <Button onClick={submitData} value="Sign In" />
          </div>
        </CustomForm>

        <div className="forgot-password">
          <a href="#forgot">Forgot your password?</a>
        </div>
      </div>
    </div>
  );
};

export default Signin;
