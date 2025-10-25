import { useSelector } from "react-redux";
import "./Home.css";

const Home = () => {
  const userSelector = useSelector((state) => state.user);

  return (
    <div className="home-container">
      <header className="home-header">
        <h2>Patient Management System</h2>
        {userSelector.username ? (
          <p className="welcome-msg">
            Welcome <span className="username">{userSelector.username}</span>
          </p>
        ) : (
          <p className="welcome-msg">You are not logged in</p>
        )}
      </header>

      <div className="features">
        <div className="feature">
          <div className="feature-icon">📝</div>
          <h3>Patient Register</h3>
          <p>Register new patients into the system efficiently.</p>
          <a href="/registerpatient" className="feature-btn">
            Register Patient
          </a>
        </div>

        <div className="feature">
          <div className="feature-icon">🔍</div>
          <h3>Search Patient</h3>
          <p>View and manage medical history of patients with ease.</p>
          <a href="/searchpatient" className="feature-btn">
            View Medical History
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
