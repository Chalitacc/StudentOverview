import { useState } from "react";
import styles from "./AddStudent.module.css";

const AddStudent = ({ addStudent }) => {
  const [studentDetails, setStudentDetails] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    address: "",
    postal_code: "",
    city: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudentDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStudent = { id: Date.now(), ...studentDetails };

    addStudent(newStudent);

    setStudentDetails({
      first_name: "",
      last_name: "",
      phone: "",
      address: "",
      postal_code: "",
      city: "",
    });
  };

  return (
    <>
      <div className={styles.addStudentContainer}>
        <form className={styles.formContainer} onSubmit={handleSubmit}>
          <section className={styles.inputSection}>
            <div className={styles.inputContainer}>
              {/* ---------------------------------------- */}
              <div className={styles.inputEditGroup}>
                <label htmlFor="first_name">Fornavn:</label>
                <input
                  type="text"
                  name="first_name"
                  id="first_name"
                  onChange={handleChange}
                  value={studentDetails.first_name}
                />
              </div>

              {/* ---------------------------------------- */}
              <div className={styles.inputEditGroup}>
                <label htmlFor="last_name">Etternavn:</label>
                <input
                  type="text"
                  name="last_name"
                  id="last_name"
                  onChange={handleChange}
                  value={studentDetails.last_name}
                />
              </div>

              {/* ---------------------------------------- */}
              <div className={styles.inputEditGroup}>
                <label htmlFor="phone">Telefon:</label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  onChange={handleChange}
                  value={studentDetails.phone}
                />
              </div>

              {/* ---------------------------------------- */}
              <div className={styles.inputEditGroup}>
                <label htmlFor="address">Adresse:</label>
                <input
                  type="text"
                  name="address"
                  id="address"
                  onChange={handleChange}
                  value={studentDetails.address}
                />
              </div>

              {/* ---------------------------------------- */}
              <div className={styles.inputEditGroup}>
                <label htmlFor="postal_code">Post Nr:</label>
                <input
                  type="tel"
                  name="postal_code"
                  id="postal_code"
                  onChange={handleChange}
                  value={studentDetails.postal_code}
                />
              </div>

              {/* ---------------------------------------- */}
              <div className={styles.inputEditGroup}>
                <label htmlFor="city">Post Adresse:</label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  onChange={handleChange}
                  value={studentDetails.city}
                />
              </div>
            </div>
          </section>
          <button className={styles.submitButton} type="submit">
            Legg til
          </button>
        </form>
      </div>
    </>
  );
};

export default AddStudent;
