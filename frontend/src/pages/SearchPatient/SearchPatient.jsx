import { useState } from "react";
import "./SearchPatient.css";
import Button from "../../components/Button/Button";
import { makeGETrequest, makePOSTrequest } from "../../utils/api";
import CustomForm from "../../components/CustomForm/CustomForm";
import { useSelector } from "react-redux";
import "./SearchPatient.css";

const SearchPatient = () => {
  const [idnumber, setIdNumber] = useState("");
  const [message, setMessage] = useState("");
  const [patient, setPatient] = useState({});
  const [newMedicalRecord, setNewMedicalrecord] = useState("");
  const [
    showNewMedicalRecordFieldAndButton,
    setshowNewMedicalRecordFieldAndButton,
  ] = useState(false);

  const [updatedEmail, setUpdatedEmail] = useState("");
  const [updatedPhone, setUpdatedPhone] = useState("");

  const [showUpdateContactFields, setShowUpdateContactFields] = useState(false);

  const userSelector = useSelector((state) => state.user);

  async function submitSearch(e) {
    e.preventDefault();
    const res = await makeGETrequest(
      `http://localhost:5000/patients/search?idnumber=${idnumber}`
    );

    setMessage(res.message);

    // Don't try to access a property of an external object(e.g: coming from DB) directly, always perform if check
    if (res.patient) {
      setPatient(JSON.parse(res.patient));
    } else {
      setPatient({});
    }
  }

  async function submitNewMedicalRecord(e) {
    e.preventDefault();
    // res will have the patient with the new updated medical record
    const res = await makePOSTrequest(
      "http://localhost:5000/patients/addnewmedicalrecord",
      {
        medicalrecord: newMedicalRecord,
        idnumber: patient.idnumber,
      },
      localStorage.getItem("token")
    );

    if (res.status === 201) {
      setNewMedicalrecord("");
      setshowNewMedicalRecordFieldAndButton(
        !showNewMedicalRecordFieldAndButton
      );
      // Patient medical record is updated with a new record so reassign patient with new values
      setPatient(JSON.parse(res.patient));
    }
    setMessage(res.message);
  }

  async function updateContact(e) {
    e.preventDefault();
    const res = await makePOSTrequest(
      "http://localhost:5000/patients/updatecontact",
      {
        idnumber: patient.idnumber,
        email: updatedEmail,
        phone: updatedPhone,
      },
      localStorage.getItem("token")
    );
    if (res.status === 201) {
      setShowUpdateContactFields(!showUpdateContactFields);
      setPatient(JSON.parse(res.patient));
    }

    setMessage(res.message);
  }

  return (
    <div className="searchpatient-container">
      <h2>Search Patient Records</h2>
      
      <div className="search-form">
        <CustomForm>
          <div className="form-group">
            <label htmlFor="idnumber">Patient ID Number</label>
            <CustomForm.IDNumber
              id="idnumber"
              value={idnumber}
              onChange={(e) => setIdNumber(e.target.value)}
            />
          </div>
          <Button value="Search Patient" onClick={submitSearch} />
        </CustomForm>
      </div>

      {message && (
        <div className={`message ${message.includes('success') || message.includes('Success') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      {patient.username && (
        <div className="patient-card">
          <div className="patient-header">
            <div className="patient-avatar">
              {patient.username.charAt(0).toUpperCase()}
            </div>
            <div className="patient-info">
              <h3>{patient.username}</h3>
              <div className="patient-id">ID: {patient.idnumber}</div>
            </div>
          </div>

          <div className="patient-details">
            <div className="detail-item">
              <div className="detail-label">Email</div>
              <div className="detail-value">{patient.email}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Phone</div>
              <div className="detail-value">{patient.phone}</div>
            </div>
            <div className="detail-item full-width">
              <div className="detail-label">Address</div>
              <div className="detail-value">{patient.address}</div>
            </div>
          </div>

          {patient.medicalrecord && patient.medicalrecord.length > 0 && (
            <div className="medical-records">
              <h4>Medical Records</h4>
              <ul className="record-list">
                {patient.medicalrecord.map((item, index) => (
                  <li key={index} className="record-item">
                    <div className="record-date">{item.date}</div>
                    <div className="record-content">{item.record}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="action-buttons">
            {/* Only a doctor can diagnose a patient so add new medical record */}
            {userSelector.doctor && (
              <Button
                value="Add New Medical Record"
                onClick={() =>
                  setshowNewMedicalRecordFieldAndButton(
                    !showNewMedicalRecordFieldAndButton
                  )
                }
              />
            )}

            {/* Only admin can update patient contact info */}
            {userSelector.admin && (
              <Button
                value="Update Contact Information"
                onClick={() =>
                  setShowUpdateContactFields(!showUpdateContactFields)
                }
              />
            )}
          </div>

          {showUpdateContactFields && (
            <div className="update-form">
              <h4>Update Contact Information</h4>
              <CustomForm>
                <div className="form-group">
                  <label htmlFor="updatedEmail">Email Address</label>
                  <CustomForm.Email
                    id="updatedEmail"
                    value={updatedEmail}
                    onChange={(e) => setUpdatedEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="updatedPhone">Phone Number</label>
                  <CustomForm.Phone
                    id="updatedPhone"
                    value={updatedPhone}
                    onChange={(e) => setUpdatedPhone(e.target.value)}
                  />
                </div>
                <Button value="Update Contact" onClick={updateContact} />
              </CustomForm>
            </div>
          )}

          {showNewMedicalRecordFieldAndButton && (
            <div className="update-form">
              <h4>Add New Medical Record</h4>
              <CustomForm>
                <div className="form-group">
                  <label htmlFor="newMedicalRecord">Medical Record</label>
                  <CustomForm.MedicalRecord
                    id="newMedicalRecord"
                    value={newMedicalRecord}
                    onChange={(e) => setNewMedicalrecord(e.target.value)}
                  />
                </div>
                <Button value="Save Medical Record" onClick={submitNewMedicalRecord} />
              </CustomForm>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPatient;
