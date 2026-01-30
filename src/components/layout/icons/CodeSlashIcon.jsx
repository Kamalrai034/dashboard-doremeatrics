import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/code-s-slash-fill.svg?react";


export default function CodeSlashIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
