import React from "react";
import { Box, Typography, Avatar, Button } from "@mui/material";
import "../css/TeacherDetail.css";

function TeacherDetail({ teacher, closeDetail }) {
  if (!teacher) return null;

  return (
    <div className="detail-container">
      <Box
        className="teacher-detail-container"
        style={{ padding: " 80px 20px 20px 50px" }}
      >
        {/* Nút Close */}
        <Button onClick={closeDetail} style={{ marginBottom: "20px" }}>
          Back to Teacher List
        </Button>
        {/* Header Section */}
        <Box className="header-section">
          <Avatar
            className="teacher-avatar"
            style={{ width: "120px", height: "120px" }}
          />
          <Box className="header-info">
            <Typography
              variant="h4"
              className="teacher-name"
              style={{ fontSize: "32px", fontWeight: "700" }}
            >
              {teacher.name}
            </Typography>
            <Typography className="teacher-role">
              {teacher.subject} Teacher
            </Typography>
            <Box className="teacher-contact-info">
              <Typography className="contact-item">
                <i className="fas fa-map-marker-alt"></i> {teacher.city}
              </Typography>
              <Typography className="contact-item">
                <i className="fas fa-phone"></i> {teacher.phone}
              </Typography>
              <Typography className="contact-item">
                <i className="fas fa-envelope"></i> {teacher.email}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* About Section */}
        <Box className="about-section">
          <Typography variant="h6" className="section-title">
            About:
          </Typography>
          <Typography className="section-content">{teacher.about}</Typography>
        </Box>

        {/* Education Section */}
        <Box className="education-section">
          <Typography variant="h6" className="section-title">
            Education:
          </Typography>
          <ul className="education-list">
            <li className="education-item">
              <Typography className="education-degree">
                {teacher.education}
              </Typography>
              <Typography className="education-duration">
                {/* Add any specific duration if applicable */}
              </Typography>
            </li>
          </ul>
        </Box>

        {/* Expertise Section */}
        <Box className="expertise-section">
          <Typography variant="h6" className="section-title">
            Expertise:
          </Typography>
          <Typography className="section-content">{teacher.expertise}</Typography>
        </Box>
      </Box>
    </div>
  );
}

export default TeacherDetail;
