import { useState } from "react";
import styles from "./App.module.css";
import { students } from "./components/StudentData/studentData.js";
import StudentCard from "./components/StudentCard/studentcard.jsx";
import AddStudent from "./components/AddStudent/AddStudent.jsx";
import EditStudent from "./components/EditStudent/EditStudent.jsx";
import sonansLogo from "./assets/image/sonansLogo.png";
function App() {
  const [studentsList, setStudentList] = useState(students);
  const [sortedField, setSortedField] = useState("first_name");
  const [sortingOrder, setSortingOrder] = useState("asc");
  const [selectStudent, setSelectStudent] = useState(null);

  // Sorting
  const sortedStudents = [...studentsList].sort((a, b) => {
    const firstValue = a[sortedField];
    const secondValue = b[sortedField];
    if (sortingOrder === "asc") {
      return firstValue.localeCompare(secondValue, "no");
    } else {
      return secondValue.localeCompare(firstValue, "no");
    }
  });

  //Remove and clear
  const clearStudent = () => {
    setStudentList([]);
  };

  const removeStudent = (id) => {
    const updateStudentList = studentsList.filter(
      (students) => students.id !== id,
    );
    setStudentList(updateStudentList);
  };

  // Add student
  const [addShowStudent, setAddShowStudent] = useState(false);
  const addStudent = (newStudent) => {
    setStudentList([newStudent, ...studentsList]);
    setAddShowStudent(false);
  };

  // Edit student
  const [isEditing, setIsEditing] = useState(false);

  const updateStudent = (updateStudent) => {
    const updateStudentList = studentsList.map((student) =>
      student.id === updateStudent.id ? updateStudent : student,
    );

    setStudentList(updateStudentList);

    setSelectStudent(null); //lukker pop up helt etter endring

    setIsEditing(false);
  };

  return (
    <>
      <div className={styles.rootContainer}>
        <header className={styles.header}>
          <img src={sonansLogo} alt="SonansLogo" className={styles.logo} />
          <h1> Student overview</h1>
        </header>

        {/* filter and sort function  */}
        <div className={styles.controlFunctions}>
          <select
            value={sortedField}
            onChange={(event) => setSortedField(event.target.value)}
            className={`${styles.controlButtons} ${styles.selectBox}`}
          >
            <option value="first_name">Fornavn</option>
            <option value="last_name">Etternavn</option>
            <option value="address">Adresse</option>
            <option value="city">Sted</option>
          </select>

          <select
            value={sortingOrder}
            onChange={(event) => setSortingOrder(event.target.value)}
            className={`${styles.controlButtons} ${styles.selectBox}`}
          >
            <option value="asc">A - Å</option>
            <option value="desc">Å - A</option>
          </select>

          <button
            className={`${styles.controlButtons} ${styles.clearButton}`}
            onClick={clearStudent}
          >
            Tøm listen
          </button>
          <button
            className={`${styles.controlButtons} ${styles.addButton}`}
            onClick={() => setAddShowStudent(true)}
          >
            Legg til student
          </button>
        </div>

        <main className={styles.main}>
          <ul className={styles.studentList}>
            {sortedStudents.map((students) => (
              <StudentCard
                key={students.id}
                students={students}
                removeStudent={removeStudent}
                setSelectStudent={setSelectStudent}
              />
            ))}
          </ul>
          {/* popUp funksjon for add student*/}
          {addShowStudent && (
            <div className={styles.popUpBox}>
              <div className={styles.popUp}>
                <AddStudent addStudent={addStudent}></AddStudent>
                <button
                  onClick={() => setAddShowStudent(false)}
                  className={styles.closeButton}
                >
                  Lukk
                </button>
              </div>
            </div>
          )}

          {/* popUp funksjon for hver student card */}

          {selectStudent && (
            <div className={styles.popUpBox}>
              <div className={styles.popUp}>
                {isEditing ? (
                  <EditStudent
                    selectStudent={selectStudent}
                    updateStudent={updateStudent}
                  ></EditStudent>
                ) : (
                  <div className={styles.studentCard}>
                    <h2>
                      <strong>Navn:</strong> {selectStudent.first_name}{" "}
                      {selectStudent.last_name}
                    </h2>
                    <p>
                      <strong>Tlf: </strong>
                      {selectStudent.phone}
                    </p>
                    <p>
                      <strong>Adresse:</strong> {selectStudent.address}
                    </p>
                    <p>
                      <strong>Post nr:</strong> {selectStudent.postal_code}
                    </p>
                    <p>
                      <strong>Sted: </strong>
                      {selectStudent.city}
                    </p>
                    <button
                      onClick={() => setIsEditing(true)}
                      className={styles.studentCardButtons}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setSelectStudent(null)}
                      className={styles.studentCardButtons}
                    >
                      Lukk
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export default App;
