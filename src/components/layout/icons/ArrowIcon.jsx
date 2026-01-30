import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/arowIcon.svg?react";


export default function ArrowIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} fill="currentColor" />
  );
}
