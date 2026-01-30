import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/color-bar-chart.svg?react";


export default function BarColorIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
