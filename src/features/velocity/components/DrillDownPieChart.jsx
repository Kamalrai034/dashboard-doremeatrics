import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useMemo } from "react";
import { Box, Breadcrumbs, Link, Typography } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useVelocity } from "../context/VelocityContext";

const DrillDownPieChart = () => {
  const {
    viewType,
    selectedApp,
    selectedService,
    data,
    selectApp,
    selectService,
    resetToApps,
  } = useVelocity();

  const chartOptions = useMemo(() => {
    let seriesData = [];

    // Data Transformation Logic
    if (viewType === "application") {
      seriesData = data.map((app) => ({
        name: app.appName,
        y: app.services.reduce(
          (acc, s) => acc + s.builds.pass + s.builds.fail,
          0,
        ),
      }));
    } else if (viewType === "service") {
      const app = data.find((a) => a.appName === selectedApp);
      seriesData = app.services.map((s) => ({
        name: s.serviceName,
        y: s.builds.pass + s.builds.fail,
      }));
    } else if (viewType === "build") {
      const app = data.find((a) => a.appName === selectedApp);
      const service = app.services.find(
        (s) => s.serviceName === selectedService,
      );
      seriesData = [
        { name: "Pass", y: service.builds.pass, color: "#52C41A" },
        { name: "Fail", y: service.builds.fail, color: "#FF4D4F" },
      ];
    }

    return {
      chart: { type: "pie", height: 350 },
      title: { text: "" },
      tooltip: { pointFormat: "{series.name}: <b>{point.y}</b>" },
      plotOptions: {
        pie: {
          innerSize: "0%",
          allowPointSelect: true,
          cursor: "pointer",
          // Defining multiple dataLabels via an array
          dataLabels: [
            {
              // Percentage inside the slice
              enabled: true,
              distance: -45, // Moves label inside
              format: "{point.percentage:.1f}%",
              style: {
                color: "white",
                textOutline: "none",
                fontSize: "12px",
                fontWeight: "bold",
              },
            },
            {
              // Name outside the slice
              enabled: true,
              distance: 30, 
              format: "<b>{point.name}</b>",
              connectorColor: "silver",
              style: {
                color: "#595959",
                textOutline: "none",
                fontSize: "11px",
              },
            },
          ],
          point: {
            events: {
              click: function () {
                if (viewType === "application") selectApp(this.name);
                else if (viewType === "service") selectService(this.name);
              },
            },
          },
        },
      },
      credits: { enabled: false },
      series: [{ name: "Builds", colorByPoint: true, data: seriesData }],
    };
  }, [viewType, selectedApp, selectedService, data, selectApp, selectService]);

  return (
    <Box sx={{ width: "100%" }}>
      {/* Dynamic Breadcrumbs specifically for the Chart */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 0, gap: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, color: "#262626" }}>
          Applications
        </Typography>
        <NavigateNextIcon sx={{ fontSize: 16, color: "#8C8C8C" }} />

        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          sx={{ fontSize: "14px" }}
        >
          <Link
            underline="hover"
            component="button"
            onClick={resetToApps}
            sx={{
              color: viewType === "application" ? "#1890FF" : "#8C8C8C",
              fontWeight: viewType === "application" ? 700 : 500,
              border: "none",
              background: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            All
          </Link>
          {selectedApp && (
            <Link
              underline="hover"
              component="button"
              onClick={() => selectApp(selectedApp)}
              sx={{
                color: viewType === "service" ? "#1890FF" : "#8C8C8C",
                fontWeight: viewType === "service" ? 700 : 500,
                border: "none",
                background: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {selectedApp}
            </Link>
          )}
          {selectedService && (
            <Typography
              sx={{ color: "#1890FF", fontWeight: 700, fontSize: "14px" }}
            >
              {selectedService}
            </Typography>
          )}
        </Breadcrumbs>
      </Box>

      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </Box>
  );
};

export default DrillDownPieChart;
