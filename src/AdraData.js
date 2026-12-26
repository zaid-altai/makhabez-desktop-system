/** @format */

import NewSubForm from "./newSubForm";
import ViewSuberById from "./ViewSuberById";
import { DataContext } from "./dataContext";
import { useContext } from "react";

export default function AdraData() {
  const data = useContext(DataContext);

  const endSubers = data.filter((element) => {
    const today = new Date();
    const subDate = new Date(element.subDate);
    const differentBetweenDates = today - subDate;
    return differentBetweenDates > 2592000000 ? element : null;
  });

  return (
    <div
      style={{
        width: "80%",
        overflowY: "auto",
        padding: "30px",
        background: "linear-gradient(180deg, #FAFAFC, #F3F1F9)",
      }}
    >
      {/* Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "25px",
          marginBottom: "30px",
        }}
      >
        {/* Card */}
        <div
          style={{
            flex: 1,
            height: "190px",
            background: "linear-gradient(135deg, #8C5ED1, #6F3DC1)",
            borderRadius: "22px",
            color: "white",
            padding: "20px",
            boxShadow: "0 15px 30px rgba(140,94,209,0.35)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ opacity: 0.9 }}>عدد المشتركين</div>

          <div
            style={{
              height: "3px",
              background: "#2FAE7B",
              borderRadius: "10px",
              margin: "10px 0 20px",
            }}
          />

          <div style={{ fontSize: "38px", fontWeight: "bold" }}>
            {data.length}
          </div>
        </div>

        {/* Card */}
        <div
          style={{
            flex: 1,
            height: "190px",
            background: "linear-gradient(135deg, #8C5ED1, #6F3DC1)",
            borderRadius: "22px",
            color: "white",
            padding: "20px",
            boxShadow: "0 15px 30px rgba(140,94,209,0.35)",
            position: "relative",
          }}
        >
          <div style={{ opacity: 0.9 }}>اجمالي الإيرادات</div>

          <div
            style={{
              height: "3px",
              background: "#2FAE7B",
              borderRadius: "10px",
              margin: "10px 0 20px",
            }}
          />

          <div style={{ fontSize: "30px", fontWeight: "bold" }}>
            {data.length * 35000} IQD
          </div>
        </div>

        {/* Card */}
        <div
          style={{
            flex: 1,
            height: "190px",
            background: "#FFFFFF",
            borderRadius: "22px",
            color: "#333",
            padding: "20px",
            boxShadow: "0 15px 30px rgba(0,0,0,0.08)",
            border: "1px solid #EAEAEA",
          }}
        >
          <div style={{ color: "#6F3DC1", fontWeight: "600" }}>
            الاشتراكات المنتهية
          </div>

          <div
            style={{
              height: "3px",
              background: "#2FAE7B",
              borderRadius: "10px",
              margin: "10px 0 20px",
            }}
          />

          <div
            style={{
              fontSize: "38px",
              fontWeight: "bold",
              color: "#1E8F62",
            }}
          >
            {endSubers.length}
          </div>
        </div>
      </div>

      {/* Forms */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          marginTop: "20px",
        }}
      >
        <NewSubForm />
        <ViewSuberById />
      </div>
    </div>
  );
}
