import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import '../css/TeacherDetail.css';

function TeacherDetail() {
    return (
        <Box className="teacher-detail-container" style={{padding:" 80px 20px 20px 50px"}}>
            {/* Header Section */}
            <Box className="header-section">
                <Avatar className="teacher-avatar" style={{ width: "120px", height: "120px" }} />
                <Box className="header-info">
                    <Typography variant="h4" className="teacher-name" style={{fontSize:"32px",fontWeight:"700"}}>Maria Historia</Typography>
                    <Typography className="teacher-role">Programming Teacher</Typography>
                    <Box className="teacher-contact-info">
                        <Typography className="contact-item">
                            <i className="fas fa-map-marker-alt"></i> Jakarta, Indonesia
                        </Typography>
                        <Typography className="contact-item">
                            <i className="fas fa-phone"></i> +12 345 6789 0
                        </Typography>
                        <Typography className="contact-item">
                            <i className="fas fa-envelope"></i> pearn@mail.com
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* About Section */}
            <Box className="about-section">
                <Typography variant="h6" className="section-title">About:</Typography>
                <Typography className="section-content">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </Typography>
            </Box>

            {/* Education Section */}
            <Box className="education-section">
                <Typography variant="h6" className="section-title">Main Subject:</Typography>
                <ul className="education-list">
                    <li className="education-item">
                        <Typography className="education-degree">Information Teachnology</Typography>
                        <Typography className="education-duration">2013-2017</Typography>
                    </li>
                    <li className="education-item">
                        <Typography className="education-degree">Master of IT in Mindx, University Akademi Historia</Typography>
                        <Typography className="education-duration">2017-2020</Typography>
                    </li>
                </ul>
            </Box>

            {/* Expertise Section */}
            <Box className="expertise-section">
                <Typography variant="h6" className="section-title">Expertise:</Typography>
                <Typography className="section-content">Science, Math, Physics</Typography>
            </Box>
        </Box>
    );
}

export default TeacherDetail;
