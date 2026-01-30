import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/color-pie-chart.svg?react";


export default function PieColorIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
