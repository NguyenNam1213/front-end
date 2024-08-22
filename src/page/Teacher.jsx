
import React, { useContext } from 'react'
import { Box, Button } from '@mui/material';
import { TeacherContext } from '../TeacherContext';
import "../css/Teacher.css"

const Teacher = () => {
  const { teachers } = useContext(TeacherContext);

  const handleAddNewTeacher = () => {
    // navigate('/add-new-teacher');
  };

  return (
    <div className="teacher">
      <Box className="teacher-header">
        <h1 style={{fontWeight:"700",fontSize:"36px",lineHeight:"54px",color:"#303972"}}>Teachers</h1>
        <Button
            variant="contained"
            color="primary"
            onClick={handleAddNewTeacher}
            style={{ marginLeft: '20px', backgroundColor: '#4D44B5', color: '#fff',borderRadius:"40px" }}
          >
            Add New Teacher
          </Button>
      </Box>
      <div className="teacher-list">
        {teachers.map((teacher, index) => (
          <div key={index} className="teacher-card">
            <div className="teacher-avatar1"></div>
            <div className="teacher-info1">
              <h3>{teacher.name}</h3>
              <p>{teacher.subject}</p>
              <p>Email: {teacher.email}</p>
              <p>Phone: {teacher.phone}</p>
            </div>
            <div className="teacher-actions">
              <button className="phone-icon">📞</button>
              <button className="mail-icon">✉️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teacher;
