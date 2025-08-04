import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Box, Typography, List, ListItem, ListItemText } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SideBar from '../scenes/global/SideBar';

function Activities() {
  const news = {
    "Thứ Hai, 22/07": [
      "CEO công bố định hướng chiến lược mới cho quý III.",
      "Nhóm Alpha hoàn thành cột mốc quan trọng sớm hơn dự kiến.",
      "Chương trình chăm sóc sức khỏe mới được triển khai.",
    ],
    "Thứ Ba, 23/07": [
      "Công ty hợp tác với GreenTech để thúc đẩy phát triển bền vững.",
      "Báo cáo đánh giá hiệu suất tháng được công bố.",
    ],
    "Thứ Tư, 24/07": [
      "Khóa đào tạo nội bộ về công cụ AI đã sẵn sàng.",
      "Chào mừng các thành viên mới gia nhập nhóm Thiết kế sản phẩm.",
    ],
    "Thứ Năm, 25/07": [
      "Nhóm Tài chính chia sẻ báo cáo doanh thu quý II.",
      "Nhắc nhở bảo mật: Kích hoạt xác thực hai bước cho tất cả tài khoản.",
    ],
    "Thứ Sáu, 26/07": [
      "Cải tạo văn phòng đã hoàn tất – ảnh đã được cập nhật.",
      "Video buổi Town Hall của CEO đã được tải lên.",
    ],
  };

  return (
    <>
      <SideBar />
      <Box m="30px" marginLeft="280px">
        <Typography
          variant="h4"
          sx={{ mb: 3, fontWeight: "bold", color: "#3f51b5" }}
        >
          Thông báo
        </Typography>
        {Object.keys(news).map((date) => (
          <Accordion
            key={date}
            sx={{
              marginTop: "10px",
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
              boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.1)",
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "#3f51b5" }} />}
              sx={{
                backgroundColor: "#e8eaf6",
                borderRadius: "8px 8px 0 0",
                padding: "0 16px",
                "& .MuiAccordionSummary-content": { margin: "12px 0" },
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "#3f51b5" }}
              >
                {date}
              </Typography>
            </AccordionSummary>
            <AccordionDetails
              sx={{ padding: "16px", backgroundColor: "#fafafa" }}
            >
              <List>
                {news[date].map((item, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      padding: "8px 0",
                      borderBottom: "1px solid #e0e0e0",
                      "&:last-child": { borderBottom: "none" },
                    }}
                  >
                    <ListItemText primary={item} sx={{ color: "#424242" }} />
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </>
  );
}

export default Activities;
