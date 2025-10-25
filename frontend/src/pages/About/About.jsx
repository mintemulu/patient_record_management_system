import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h2>About Our System</h2>
        <p className="about-description">
          A comprehensive Patient Record Management System designed to streamline healthcare operations, 
          improve patient care, and enhance medical record keeping with modern technology.
        </p>
        
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🏥</span>
            <h3>Patient Management</h3>
            <p>Efficiently register and manage patient information with secure data storage and easy retrieval.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">📋</span>
            <h3>Medical Records</h3>
            <p>Comprehensive medical history tracking with detailed records and chronological documentation.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">🔍</span>
            <h3>Search & Access</h3>
            <p>Quick and secure patient lookup with advanced search capabilities and role-based access control.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">👨‍⚕️</span>
            <h3>Doctor Portal</h3>
            <p>Dedicated interface for healthcare providers to manage patients and update medical records.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">🔒</span>
            <h3>Security & Privacy</h3>
            <p>Advanced security measures to protect sensitive patient data and ensure HIPAA compliance.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">📱</span>
            <h3>Modern Interface</h3>
            <p>Responsive design that works seamlessly across all devices with an intuitive user experience.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
