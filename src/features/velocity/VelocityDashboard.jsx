import {
  Box,
  Grid,
  Paper,
  Typography,
  Breadcrumbs,
  Link,
  ToggleButtonGroup,
  ToggleButton,
  Button,
} from "@mui/material";
import { VelocityProvider } from "./context/VelocityContext";
import VelocitySidebar from "./components/VelocitySidebar";
import StatCard from "./components/StatCard";
// import BuildPieChart from './components/BuildPieChart';
import { mockBuildData } from "../velocity/utils/dataTransformers";
// import DrillDownPieChart from './components/DrillDownPieChart';
import BuildDistributionGraph from "./components/BuildDistributionGraph";
import BuildSummaryFilter from "./components/BuildSummaryFilter";
import VelocitySubHeader from "./components/VelocitySubHeader";
import PieChartIcon from "../../components/layout/icons/PieChartIcon";
import InfoIcon from "../../components/layout/icons/InfoIcon";
import PieColorIcon from "../../components/layout/icons/PieColorIcon";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined"; // For Report button
import { useState } from "react";

const VelocityDashboard = () => {
  const [timeRange, setTimeRange] = useState("1W");
  const handleTimeChange = (event, newRange) => {
    if (newRange !== null) setTimeRange(newRange);
  };
  return (
    <VelocityProvider data={mockBuildData}>
      <Box
        sx={{
          display: "flex",
          flexGrow: 1,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <VelocitySidebar />

        {/* Container for the scrollable area */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/*  Sticky Header Bar */}
          <VelocitySubHeader />

          {/* Scrollable Content Body */}
          <Box sx={{ flexGrow: 1, overflowY: "auto", bgcolor: "#ffffff" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: "20px",
                py: "20px",
              }}
            >
              <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "#262626",
                  fontSize: "16px",
                }}
              >
                <PieColorIcon sx={{ fontSize: 20 }} /> Velocity Insights
              </Typography>
            </Box>

            <BuildSummaryFilter />

            <Box sx={{ borderTop: "1px solid #F0F0F0" }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  px: "20px",
                  py: "20px",
                }}
              >
                <Typography
                  sx={{ fontSize: "16px", fontWeight: 600, color: "#262626" }}
                >
                  Build Summary
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <ToggleButtonGroup
                    value={timeRange}
                    exclusive
                    onChange={handleTimeChange}
                    size="small"
                    sx={{
                      bgcolor: "#F5F5F5",
                      p: "2px",
                      borderRadius: "6px",
                      "& .MuiToggleButton-root": {
                        border: "none",
                        px: 1.5,
                        py: 0.5,
                        fontSize: "12px",
                        textTransform: "none",
                        borderRadius: "4px !important",
                        color: "#8C8C8C",
                        "&.Mui-selected": {
                          bgcolor: "#fff",
                          color: "#1890FF",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                          fontWeight: 600,
                        },
                      },
                    }}
                  >
                    <ToggleButton value="1D">1D</ToggleButton>
                    <ToggleButton value="1W">1W</ToggleButton>
                    <ToggleButton value="1M">1M</ToggleButton>
                    <ToggleButton value="1Y">1Y</ToggleButton>
                  </ToggleButtonGroup>

                  {/* Dot Separator as seen in Figma */}
                  <Box
                    sx={{
                      width: 4,
                      height: 4,
                      bgcolor: "#D9D9D9",
                      borderRadius: "50%",
                    }}
                  />

                  {/* Report Button */}
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<FileDownloadOutlinedIcon />}
                    sx={{
                      textTransform: "none",
                      color: "#595959",
                      borderColor: "#D9D9D9",
                      borderRadius: "6px",
                      fontSize: "12px",
                      px: 2,
                      "&:hover": { borderColor: "#1890FF", color: "#1890FF" },
                    }}
                  >
                    Report
                  </Button>
                </Box>
              </Box>

              <Box sx={{ px: "20px" }}>
                {/* Date Information */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    // mb: "12px",
                  }}
                >
                  <InfoIcon sx={{ width: 17, height: 17, color: "#8C8C8C" }} />
                  <Typography
                    sx={{ fontSize: "14px", fontWeight: 600, color: "#787878" }}
                  >
                    Showing Information from{" "}
                    <span style={{ color: "#2f2f2f" }}>1 Aug 2025</span> to{" "}
                    <span style={{ color: "#2f2f2f" }}>7 Aug 2025</span>
                  </Typography>
                </Box>

                <Grid
                  container
                  spacing={2}
                  sx={{
                    width: "auto",
                    ml: "-8px",
                    mr: "-8px",
                    mt: 0,
                  }}
                >
                  <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                      title="Average Build Time"
                      value="00:23:23"
                      trend="12%"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                      title="Total Builds"
                      value="122"
                      subValue="110"
                      trend="12%"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                      title="Build Success rate"
                      value="95%"
                      trend="12%"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                      title="Build Failure rate"
                      value="5%"
                      trend="12%"
                      isNegative
                    />
                  </Grid>
                </Grid>
              </Box>
            </Box>

            <Typography variant="h6" fontSize={"12px"} mb={"12px"} mt={"32px"} fontWeight={600} color={"#2f2f2f"} sx={{ px: "20px" }}>
              Build Distribution Graph
            </Typography>
            <Box sx={{px:"20px" }}>
            <BuildDistributionGraph />
            </Box>
          </Box>
        </Box>
      </Box>
    </VelocityProvider>
  );
};

export default VelocityDashboard;
