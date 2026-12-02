import React from "react";
import { colors } from "./styles";

export default function Toast({ notif }) {
  if (!notif) return null;

  const bg =
    notif.type === "err"  ? "#da3633" :
    notif.type === "info" ? colors.accent :
    colors.green;

  return (
    <div style={{
      position: "fixed",
      top: 18,
      left: "50%",
      transform: "translateX(-50%)",
      background: bg,
      color: "#fff",
      padding: "9px 22px",
      borderRadius: 20,
      zIndex: 9999,
      fontSize: 13,
      fontWeight: 700,
      boxShadow: "0 4px 24px rgba(0,0,0,.6)",
      animation: "toastIn .2s ease",
      whiteSpace: "nowrap",
    }}>
      {notif.msg}
    </div>
  );
}