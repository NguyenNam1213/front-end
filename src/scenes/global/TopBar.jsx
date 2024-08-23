import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import InputBase from "@mui/material/InputBase";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchIcon from "@mui/icons-material/Search";
import NotificationDropdown from "../../component/NotificationDropdown";
import './Topbar.css';

const Topbar = () => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box className="topbar">
      {/* Search Box */}
      <Box className="search-box">
        <IconButton type="button" className="search-button">
          <SearchIcon />
        </IconButton>
        <InputBase placeholder="Search here..." className="search-input" />
      </Box>

      {/* Icons */}
      <Box className="icons-box">
        <IconButton className="icon-button" onClick={handleClick}>
          <NotificationsOutlinedIcon />
        </IconButton>
        <IconButton className="icon-button">
          <SettingsOutlinedIcon />
        </IconButton>
        <Box className="user-info1">
          <PersonOutlinedIcon />
          <span className="user-name">Nabila A.</span>
          <span className="user-role">Admin</span>
        </Box>
      </Box>
      <NotificationDropdown anchorEl={anchorEl} handleClose={handleClose} />
    </Box>
  );
};

export default Topbar;
