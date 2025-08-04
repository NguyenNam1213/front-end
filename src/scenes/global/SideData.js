import React from 'react'
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import Face6Icon from '@mui/icons-material/Face6';
import EventIcon from '@mui/icons-material/Event';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import ChatIcon from '@mui/icons-material/Chat';
import AnalyticsIcon from '@mui/icons-material/Analytics';
export const SideData = [
    {
        title: "Trang chủ",
        icon: <HomeIcon></HomeIcon>,
        link: "/"
    },

    {
        title: "Họp",
        icon: <PersonIcon></PersonIcon>,
        link: "/Meeting"
    },
    {
        title: "Nhân viên",
        icon: <Face6Icon></Face6Icon>,
        link: "/Employee"
    },
    {
        title: "Sự kiện",
        icon: <EventIcon></EventIcon>,
        link: "/Event"
    },
    {
        title: "Tài chính",
        icon: <LocalAtmIcon></LocalAtmIcon>,
        link: "/Finance"
    },
    {
        title: "Người dùng",
        icon: <AccountBoxIcon></AccountBoxIcon>,
        link: "/User"
    },
    
    {
        title: "Thông báo",
        icon: <AnalyticsIcon></AnalyticsIcon>,
        link: "/Activity"
    },
    
]
 


