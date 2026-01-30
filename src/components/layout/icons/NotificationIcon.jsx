import { SvgIcon } from "@mui/material";
// import appLogo from "@/assets/icons/appLogo.svg?react";
import applogo from "../../../assets/notification.svg?react";


export default function NotificationIcon(props) {
  return (
    <SvgIcon component={applogo} inheritViewBox {...props} />
  );
}
