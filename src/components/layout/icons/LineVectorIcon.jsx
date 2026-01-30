import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/line-vector.svg?react";


export default function LineVectorIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
