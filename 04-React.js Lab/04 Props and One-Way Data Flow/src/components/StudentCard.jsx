const StudentCard = ({ student }) => {
  return (
    <div>
      <h2>{student.name}</h2>
      <p>{student.age}</p>
    </div>
  );
};

export default StudentCard;