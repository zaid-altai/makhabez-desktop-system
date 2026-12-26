/** @format */
import { DialogContext } from "./dialogContext";
import { useContext, useState } from "react";
import { SellectedIdContext } from "./SellectedIdContext";
import { GetDataContext } from "./getDataContext";
import { SnacksContext } from "./SnacksContext";
import axios from "axios";
import Slide from "@mui/material/Slide";
function SlideTransition(props) {
  return <Slide {...props} direction='up' />;
}
export default function ReNewSub({ isVisible }) {
  const { dialogsVis, setDialogsVis } = useContext(DialogContext);
  const [clickedMonth, setClickedMonth] = useState("");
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
        onClick={() => setDialogsVis({ ...dialogsVis, reNew: false })}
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
          width: "520px",
          background: "#FFFFFF",
          borderRadius: "0px 0px 26px 26px",
          padding: "30px",
          boxSizing: "border-box",
          boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "30px",
        }}>
        {/* Accent */}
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

        <h2 style={{ margin: 0, color: "#333" }}>اختر مدة تجديد الاشتراك</h2>
        {/* Options */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "18px",
          }}>
          {["شهر واحد", "شهران", "ثلاثة أشهر", "أربعة أشهر"].map(
            (text, index) => (
              <div
                onClick={() => {
                  setClickedMonth(text);
                }}
                key={index}
                style={{
                  width: "200px",
                  height: "120px",
                  borderRadius: "18px",
                  border: "1.5px solid #DADCE0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#6F3DC1",
                  cursor: "pointer",
                  background: clickedMonth === text ? "#2FAE7B" : "#F4F5F7",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  if (text !== clickedMonth) {
                    e.currentTarget.style.background = "#EDEAF9";
                  }
                }}
                onMouseLeave={(e) => {
                  if (text !== clickedMonth) {
                    e.currentTarget.style.background = "#F4F5F7";
                  }
                }}>
                {text}
              </div>
            )
          )}
        </div>

        {/* Confirm */}
        <button
          onClick={async () => {
            let objToEdit = {};
            if (clickedMonth === "شهر واحد") {
              objToEdit = {
                subDate: new Date().toISOString().split("T")[0],
                subPeriodInMonths: "1",
                loafs: "250",
              };
            } else if (clickedMonth === "شهران") {
              objToEdit = {
                subDate: new Date().toISOString().split("T")[0],
                subPeriodInMonths: "2",
                loafs: "500",
              };
            } else if (clickedMonth === "ثلاثة أشهر") {
              objToEdit = {
                subDate: new Date().toISOString().split("T")[0],
                subPeriodInMonths: "3",
                loafs: "750",
              };
            } else if (clickedMonth === "أربعة أشهر") {
              objToEdit = {
                subDate: new Date().toISOString().split("T")[0],
                subPeriodInMonths: "4",
                loafs: "1000",
              };
            }
            await axios.put(
              `http://127.0.0.1:5000/subers/${sellectedId}`,
              objToEdit
            );
            getData();
            handleClick(SlideTransition);
            setSnackContent("تم تجديد الاشتراك بنجاح");
            setDialogsVis({ ...dialogsVis, reNew: false });
          }}
          style={{
            background: "#2FAE7B",
            border: "none",
            borderRadius: "14px",
            color: "white",
            cursor: "pointer",
            padding: "14px",
            width: "220px",
            fontSize: "16px",
            marginTop: "10px",
            transition: "background 0.25s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#249867")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#2FAE7B")}>
          تأكيد التجديد
        </button>
      </div>
    </div>
  );
}
