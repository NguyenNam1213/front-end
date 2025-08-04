import React, { useContext } from "react";
import { Box, Typography, Avatar, Button } from "@mui/material";
import { EmployeeContext } from "../EmployeeContext";
import "../css/EmployeeDetail.css";

function EmployeeDetail({ employee, closeDetail }) {
  const { employees, setEmployees } = useContext(EmployeeContext);

  if (!employee) return null;

  const handleDeleteEmployee = () => {
    const updatedEmployees = employees.filter((t) => t.id !== employee.id);
    setEmployees(updatedEmployees);

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    closeDetail();
  };

  return (
    <div className="detail-container">
      <Box
        className="employee-detail-container"
        style={{ padding: " 80px 20px 20px 50px" }}
      >
        {/* Nút Close */}
        <Button onClick={closeDetail} style={{ marginBottom: "20px" }}>
          Quay lại danh sách nhân viên
        </Button>

        {/* Nút Xóa */}
        <Button
          onClick={handleDeleteEmployee}
          style={{ marginBottom: "20px", marginLeft: "20px" }}
          color="error"
        >
          Xóa nhân viên
        </Button>

        {/* Header Section */}
        <Box className="header-section">
          <Avatar
            className="employee-avatar"
            style={{ width: "120px", height: "120px" }}
          />
          <Box className="header-info">
            <Typography
              variant="h4"
              className="employee-name"
              style={{ fontSize: "32px", fontWeight: "700" }}
            >
              {employee.name}
            </Typography>
            <Typography className="employee-role">
              {employee.position}
            </Typography>
            <Box className="employee-contact-info">
              <Typography className="contact-item">
                <i className="fas fa-map-marker-alt"></i> {employee.city}
              </Typography>
              <Typography className="contact-item">
                <i className="fas fa-phone"></i> {employee.phone}
              </Typography>
              <Typography className="contact-item">
                <i className="fas fa-envelope"></i> {employee.email}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* About Section */}
        <Box className="about-section">
          <Typography variant="h6" className="section-title">
            Giới thiệu:
          </Typography>
          <Typography className="section-content">{employee.about}</Typography>
        </Box>

        {/* Education Section */}
        <Box className="education-section">
          <Typography variant="h6" className="section-title">
            Học vấn:
          </Typography>
          <ul className="education-list">
            <li className="education-item">
              <Typography className="education-degree">
                {employee.education}
              </Typography>
              <Typography className="education-duration"></Typography>
            </li>
          </ul>
        </Box>

        {/* Expertise Section */}
        <Box className="expertise-section">
          <Typography variant="h6" className="section-title">
            Kinh nghiệm:
          </Typography>
          <Typography className="section-content">
            {employee.expertise}
          </Typography>
        </Box>
      </Box>
    </div>
  );
}

export default EmployeeDetail;
