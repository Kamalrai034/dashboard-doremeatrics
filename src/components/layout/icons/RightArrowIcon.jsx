import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/right-arrow.svg?react";


export default function RightArrowIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
