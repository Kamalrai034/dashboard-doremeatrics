// src/features/velocity/components/StatCard.jsx

import { Paper, Box, Typography, Divider, IconButton } from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import TimelineIcon from "@mui/icons-material/Timeline"; // Using as a placeholder for the trend icon

import LineVectorIcon from "../../../components/layout/icons/LineVectorIcon";

import { height, width } from "highcharts";

import InfoIcon from "../../../components/layout/icons/InfoIcon";

import ArrowIcon from "../../../components/layout/icons/ArrowIcon";

const StatCard = ({ title, value, subValue, trend, isNegative }) => {
  const trendColor = isNegative ? "#FF4D4F" : "#52C41A";

  return (
    <Paper
      elevation={0}
      sx={{
        p: "12px",
        borderRadius: "6px",
        border: "1px solid #E8E8E8",
        flex: 1,
        // minWidth: "200px",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2, gap: "6px" }}>
        <LineVectorIcon sx={{ width: "16px", height: "11px" }} />

        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: "#595959",
            fontSize: "12px",
            width: "fit-content",
          }}
        >
          {title}
        </Typography>

        <IconButton size="small" sx={{ p: 0, color: "#BFBFBF" }}>
          <InfoIcon sx={{ width: "17px", height: "17px", opacity: 0.6 }} />
        </IconButton>
      </Box>
      <Box sx={{ display: "flex", alignItems: "baseline", mb: 1.5 }}>
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, color: "#262626", fontSize: "24px" }}
        >
          {value}
        </Typography>

        {subValue && (
          <Box sx={{ display: "flex", alignItems: "baseline", ml: 1 }}>
            <Typography
              variant="h6"
              sx={{ color: "#262626", fontWeight: 700, fontSize: "18px" }}
            >
              /
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: "#52C41A",
                fontWeight: 700,
                ml: 0.5,
                fontSize: "18px",
              }}
            >
              {subValue}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "#FF4D4F",
                fontWeight: 600,
                ml: 1,
                fontSize: "12px",
              }}
            >
              12 Failed
            </Typography>
          </Box>
        )}
      </Box>

      <Divider sx={{ mb: 1.5, borderColor: "#F0F0F0" }} />
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <ArrowIcon
          sx={{
            width: 12,
            height: 12,
            color: trendColor,
            mr: 1,
            transform: isNegative ? "rotate(90deg)" : "none",
          }}
        />
        <Typography
          variant="caption"
          sx={{ color: "#595959", fontWeight: 500, fontSize: "13px" }}
        >
          {trend} Increase
        </Typography>
      </Box>
    </Paper>
  );
};

export default StatCard;
