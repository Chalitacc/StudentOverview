import { useState } from "react";
import styles from "../EditStudent/EditStudent.module.css";

const EditStudent = ({ selectStudent, updateStudent }) => {
  const [editedStudent, setEditedStudent] = useState(selectStudent);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditedStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateStudent(editedStudent);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.editForm}>
      <section className={styles.editSection}>
        <div className={styles.inputContainer}>
          {/* ----------------------------------------- */}
          <div className={styles.inputGroups}>
            <label htmlFor="first_name">Fornavn:</label>
            <input
              name="first_name"
              value={editedStudent.first_name}
              onChange={handleChange}
            />
          </div>

          {/* ----------------------------------------- */}
          <div className={styles.inputGroups}>
            <label htmlFor="last_name">EtterNavn:</label>
            <input
              name="last_name"
              value={editedStudent.last_name}
              onChange={handleChange}
            />
          </div>

          {/* ----------------------------------------- */}
          <div className={styles.inputGroups}>
            <label htmlFor="phone">Telefon:</label>
            <input
              name="phone"
              type="tel"
              value={editedStudent.phone}
              onChange={handleChange}
            />
          </div>

          {/* ----------------------------------------- */}
          <div className={styles.inputGroups}>
            <label htmlFor="address">Adresse:</label>
            <input
              name="address"
              value={editedStudent.address}
              onChange={handleChange}
            />
          </div>

          {/* ----------------------------------------- */}
          <div className={styles.inputGroups}>
            <label htmlFor="postal_code">Post nr:</label>
            <input
              name="postal_code"
              type="tel"
              value={editedStudent.postal_code}
              onChange={handleChange}
            />
          </div>

          {/* ----------------------------------------- */}
          <div className={styles.inputGroups}>
            <label htmlFor="city">Sted:</label>
            <input
              name="city"
              value={editedStudent.city}
              onChange={handleChange}
            />
          </div>
        </div>
      </section>
      <button type="submit" className={styles.saveButton}>
        Lagre endring
      </button>
    </form>
  );
};

export default EditStudent;
