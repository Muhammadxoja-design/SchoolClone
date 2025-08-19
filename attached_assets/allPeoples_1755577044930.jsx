import React from 'react';
import studentData from '../../public/students.json';

const StudentList = ({ className }) => {
  const classStudents = Object.entries(studentData[className] || {})
    .filter(([key]) => !isNaN(key))
    .map(([_, name]) => name);

  return (
    <div>
      <h4>{className} sinfi o‘quvchilari:</h4>
      <ul>
        {classStudents.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
