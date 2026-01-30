import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/bar-chart-fill.svg?react";


export default function BarChartIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
