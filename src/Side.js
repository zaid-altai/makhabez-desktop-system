/** @format */

import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
export default function Side() {
  const location = useLocation();
  return (
    <div
      style={{
        width: "20%",
        background: "linear-gradient(180deg, #DFF1E6, #F2FAF6)",
        display: "flex",
        flexDirection: "column",
        padding: "20px 10px",
        paddingTop: "60px",
        alignItems: "center",
        boxShadow: "2px 0 10px rgba(0,0,0,0.08)",
      }}>
      <Link to='/'>
        <button

          style={{
            border: "none",
            width: "210px",
            background:
              location.pathname === "/"
                ? "#8C5ED1"
                : "linear-gradient(135deg, #2FAE7B, #1E8F62)",
            color: "white",
            borderRadius: "14px",
            padding: "12px",
            margin: "15px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500",
            boxShadow: "0 6px 12px rgba(47, 174, 123, 0.35)",
          }}>
          ادارة البيانات
        </button>
      </Link>

      <Link to='subs'>
        <button
          style={{
            border: "none",
            width: "210px",
            background:
             location.pathname === "/subs"
                ? "#8C5ED1"
                : "linear-gradient(135deg, #2FAE7B, #1E8F62)",
            color: "white",
            borderRadius: "14px",
            padding: "12px",
            margin: "15px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500",
            boxShadow: "0 6px 12px rgba(47, 174, 123, 0.35)",
          }}>
          الاشتراكات
        </button>
      </Link>

      <Link to='subers'>
        <button
          style={{
            border: "none",
            width: "210px",
            background:
             location.pathname === "/subers"
                ? "#8C5ED1"
                : "linear-gradient(135deg, #2FAE7B, #1E8F62)",
            color: "white",
            borderRadius: "14px",
            padding: "12px",
            margin: "15px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500",
            boxShadow: "0 6px 12px rgba(47, 174, 123, 0.35)",
          }}>
          ادارة المشتركين
        </button>
      </Link>
      <Link to='qrcode'>
        <button
          style={{
            border: "none",
            width: "210px",
            background:
            location.pathname === "/qrcode"
                ? "#8C5ED1"
                : "linear-gradient(135deg, #2FAE7B, #1E8F62)",
            color: "white",
            borderRadius: "14px",
            padding: "12px",
            margin: "15px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500",
            boxShadow: "0 6px 12px rgba(47, 174, 123, 0.35)",
          }}>
          QRCodes
        </button>
      </Link>
      <Link to='/powder'>
        <button
          style={{
            border: "none",
            width: "210px",
            background:
            location.pathname === "/powder"
                ? "#8C5ED1"
                : "linear-gradient(135deg, #2FAE7B, #1E8F62)",
            color: "white",
            borderRadius: "14px",
            padding: "12px",
            margin: "15px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500",
            boxShadow: "0 6px 12px rgba(47, 174, 123, 0.35)",
          }}>
          ادارة اكياس الطحين
        </button>
      </Link>
    </div>
  );
}
