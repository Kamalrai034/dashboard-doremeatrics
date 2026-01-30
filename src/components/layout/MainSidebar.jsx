import { Box, List, ListItemButton, Avatar, Typography } from "@mui/material";
import AppLogo from "./icons/AppLogo";
import BarChartIcon from "./icons/BarChartIcon";
import PieChartIcon from "./icons/PieChartIcon";
import NotificationIcon from "./icons/NotificationIcon";
import CodeSlashIcon from "./icons/CodeSlashIcon";

const MainSidebar = () => {
  // Define your items here for scalability
  const navItems = [
    {
      id: "maturity",
      label: "Maturity Insights",
      icon: <BarChartIcon sx={{ width: 20, height: 20 }} />,
    }, // Replace with your SVG components
    {
      id: "velocity",
      label: "Velocity Inshights",
      icon: <PieChartIcon sx={{ width: 20, height: 20 }} />,
    },
    {
      id: "deploy",
      label: "Deploy Insights",
      icon: <NotificationIcon sx={{ width: 20, height: 20 }} />,
    },
    {
      id: "dev",
      label: "Developer Insights",
      icon: <CodeSlashIcon sx={{ width: 20, height: 20 }} />,
    },
  ];

  return (
    <Box
      sx={{
        width: "86px",
        height: "100%",
        bgcolor: "#134E9C",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flexShrink: 0,
        // No py: 3 here, we want exact control over the first item's top position
      }}
    >
      {/* 1. App Logo Container (Fixed 77px height) */}
      <Box
        sx={{
          height: "77px",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AppLogo sx={{ width: 52, height: 26 }} />
      </Box>

      {/* 2. Navigation List */}
      <List sx={{ width: "100%", p: 0 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.id}
            sx={{
              height: "77px", // Exact height from Figma
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              p: 0,
              gap: "4px", // Space between icon and text
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            {/* Replace text with your Nav Icons as you get them */}
            <Box>{item.icon}</Box>
            <Typography
              // sx={{ fontSize: '11px', textTransform: 'capitalize', }}
              sx={{
                fontSize: "11px",
                lineHeight: "1.2", // Tighten line height for better vertical centering
                textAlign: "center",
                maxWidth: "100%", // Prevent text from pushing outside the 86px
                wordWrap: "break-word",
                px: 0.5, // Minimal horizontal padding for long words
              }}
            >
              {item.label}
            </Typography>
          </ListItemButton>
        ))}
      </List>

      {/* 3. Bottom Avatar */}
      <Box
        sx={{
          mt: "auto",
          height: "77px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Avatar sx={{ width: 32, height: 32 }} />
      </Box>
    </Box>
  );
};

export default MainSidebar;
