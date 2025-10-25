import { useState } from "react";
import { useSelector } from "react-redux";

import CustomForm from "../../components/CustomForm/CustomForm";
import Button from "../../components/Button/Button";
import "./RegisterPatient.css";
import { makePOSTrequest } from "../../utils/api";

const RegisterPatient = () => {
  const [idnumber, setIDNumber] = useState("");
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [medicalrecord, setMedicalRecord] = useState("");
  const [message, setMessage] = useState("");
  const userSelector = useSelector((state) => state.user);

  async function registerPatient(e) {
    e.preventDefault();
    const res = await makePOSTrequest(
      "http://localhost:5000/patients/registerpatient",
      {
        idnumber,
        username,
        email,
        address,
        phone,
        medicalrecord,
      },
      localStorage.getItem("token")
    );
    console.log(res);

    setMessage(res.message);
  }

  return (
    <div className="registerpatient-container">
      <div className="register-form">
        <div className="form-header">
          <h2>Register New Patient</h2>
          <p>Add a new patient to the medical records system</p>
        </div>

        {message && (
          <div className={`message ${message.includes('success') || message.includes('Success') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <CustomForm>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="idnumber" className="required">ID Number</label>
              <CustomForm.IDNumber
                id="idnumber"
                value={idnumber}
                onChange={(e) => setIDNumber(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="username" className="required">Full Name</label>
              <CustomForm.UserName
                id="username"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="required">Email Address</label>
              <CustomForm.Email
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="required">Phone Number</label>
              <CustomForm.Phone
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="address" className="required">Address</label>
              <CustomForm.Address
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          {userSelector.doctor && (
            <div className="medical-record-section">
              <h3>Medical Record</h3>
              <div className="form-group">
                <label htmlFor="medicalrecord">Medical History & Notes</label>
                <CustomForm.MedicalRecord
                  id="medicalrecord"
                  value={medicalrecord}
                  onChange={(e) => setMedicalRecord(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-actions">
            <Button value="Register Patient" onClick={registerPatient} />
          </div>
        </CustomForm>
      </div>
    </div>
  );
};

export default RegisterPatient;
