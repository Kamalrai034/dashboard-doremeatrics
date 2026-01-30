import {
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";

const menuItems = [
  "Velocity Overview",
  "Dev Velocity",
  "Feature Velocity",
  "Build Velocity",
  "Deploy Velocity",
];

const VelocitySidebar = () => (
  <Box
    sx={{
      width: "240px",
      borderRight: "1px solid #E8E8E8",
      height: "100%",
      bgcolor: "#FFFFFF",
    }}
  >
    <Typography
      variant="h6"
      sx={{
        p: "24px 16px 16px 24px",
        fontWeight: 700,
        color: "#494949",
        fontSize: "14px",
      }}
    >
      Velocity Insights
    </Typography>

    <List component="nav" sx={{ px: 1.5 }}>
      {menuItems.map((item) => {
        const isActive = item === "Build Velocity";
        return (
          <ListItemButton
            key={item}
            selected={isActive}
            sx={{
              borderRadius: "8px",
              height: "40px",
              mb: 0.5,
              "&.Mui-selected": {
                bgcolor: "#f4f4f4",
                "&:hover": { bgcolor: "#EEEEEE" },
              },
              "&:hover": { bgcolor: "#FAFAFA" },
            }}
          >
            <ListItemText
              primary={item}
              primaryTypographyProps={{
                fontSize: "14px",
                fontWeight: isActive ? 600 : 500,
                color: isActive ? "#262626" : "#595959",
              }}
            />
          </ListItemButton>
        );
      })}
    </List>
  </Box>
);

export default VelocitySidebar;
