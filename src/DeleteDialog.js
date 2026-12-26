/** @format */

import { DialogContext } from "./dialogContext";
import { SellectedIdContext } from "./SellectedIdContext";
import { GetDataContext } from "./getDataContext";
import { useContext } from "react";
import axios from "axios";
import { SnacksContext } from "./SnacksContext";
import Slide from "@mui/material/Slide";
function SlideTransition(props) {
  return <Slide {...props} direction='up' />;
}
export default function DeleteDialog({ isVisible }) {
  const { dialogsVis, setDialogsVis } = useContext(DialogContext);
  const { sellectedId } = useContext(SellectedIdContext);
  const getData = useContext(GetDataContext);
  const { handleClick, setSnackContent } = useContext(SnacksContext);
  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
      }}>
      {/* Overlay */}
      <div
        onClick={() => setDialogsVis({ ...dialogsVis, delete: false })}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(3px)",
        }}
      />

      {/* Dialog */}
      <div
        style={{
          position: "relative",
          width: "460px",
          background: "#FFFFFF",
          borderRadius: "0px 0px 22px 22px",
          padding: "30px",
          boxSizing: "border-box",
          boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}>
        {/* Accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "4px",
            background: "linear-gradient(90deg, #2FAE7B, #8C5ED1)",
          }}
        />

        <h2
          style={{
            margin: 0,
            color: "#333",
            fontSize: "20px",
            textAlign: "center",
          }}>
          هل أنت متأكد من حذف المشترك؟
        </h2>

        <p
          style={{
            textAlign: "center",
            fontSize: "14px",
            color: "#777",
            margin: 0,
          }}>
          لا يمكن التراجع عن هذا الإجراء بعد تنفيذه
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            marginTop: "10px",
          }}>
          <button
            onClick={async () => {
              await axios.delete(`http://127.0.0.1:5000/subers/${sellectedId}`);
              getData();
              handleClick(SlideTransition);
              setSnackContent("تم حذف المشترك بنجاح")
              setDialogsVis({ ...dialogsVis, delete: false });
            }}
            style={{
              background: "#6F3DC1",
              border: "none",
              borderRadius: "12px",
              color: "white",
              padding: "12px 24px",
              cursor: "pointer",
              fontSize: "15px",
              transition: "background 0.25s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#5f34ad")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#6F3DC1")
            }>
            تأكيد الحذف
          </button>

          <button
            onClick={() => setDialogsVis({ ...dialogsVis, delete: false })}
            style={{
              background: "#F4F5F7",
              border: "1px solid #DADCE0",
              borderRadius: "12px",
              color: "#333",
              padding: "12px 24px",
              cursor: "pointer",
              fontSize: "15px",
              transition: "background 0.25s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#EDEAF9")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#F4F5F7")
            }>
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
