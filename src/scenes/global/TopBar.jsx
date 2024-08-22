import { Box, IconButton, useTheme } from "@mui/material";
import { useState } from "react";
import InputBase from "@mui/material/InputBase";

import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { blueGrey} from "@mui/material/colors";
import NotificationDropdown from "../../component/NotificationDropdown";
const Topbar = () => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box display="flex" justifyContent="space-between" padding={2}>
      
      <Box
          display="flex"
          backgroundColor='white'
          borderRadius="40px"
          position='relative'
          left='340px'
          height="70%"
        
          top="10px"
          
        >
        
          <IconButton type="button" sx={{ padding: 1 }}>
            <SearchIcon />
          </IconButton>
          <InputBase placeholder="Search" />
        </Box>
    
      <Box display="flex" marginRight="40px">
      
       
        <IconButton borderRadius='10px' onClick={handleClick}>
          <NotificationsOutlinedIcon />
        </IconButton>
        <IconButton>
          <SettingsOutlinedIcon />
        </IconButton>
        <IconButton>
          <PersonOutlinedIcon />
        </IconButton>
      </Box>
      <NotificationDropdown anchorEl={anchorEl} handleClose={handleClose} />
    </Box>
  );
};

export default Topbar;