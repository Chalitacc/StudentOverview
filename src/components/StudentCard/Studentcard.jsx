import styles from "../StudentCard/StudentCard.module.css";

const StudentCard = ({ students, removeStudent, setSelectStudent }) => {
  return (
    <li
      className={styles.studentCard}
      onClick={() => setSelectStudent(students)}
    >
      <h2>
        Navn: {students.first_name} {students.last_name}
      </h2>

      <p>Telefon: {students.phone}</p>
      <p> Adresse: {students.address}</p>
      <p> Post Nummer: {students.postal_code}</p>
      <p> Sted: {students.city}</p>
      <button
        className={styles.removeButton}
        onClick={(event) => {
          event.stopPropagation();
          removeStudent(students.id);
        }}
      >
        Fjern Elev
      </button>
    </li>
  );
};

export default StudentCard;
