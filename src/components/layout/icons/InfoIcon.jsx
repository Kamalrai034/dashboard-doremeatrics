import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/infoIcon.svg?react";


export default function InfoIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
