/** @format */
import { DataContext } from "./dataContext";
import { GetDataContext } from "./getDataContext";
import { useContext } from "react";
import axios from "axios";
export default function PowderManagement() {
  const data = useContext(DataContext);
  const getData = useContext(GetDataContext);
  const dataToView = data.map((element) => {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          padding: "18px 24px",
          borderTop: "1px solid #EEE",
          alignItems: "center",
          overflowY:"auto"
        }}>
        <div
          style={{
            fontSize: "17px",
            fontWeight: "500",
            color: "#333",
          }}>
          {element.name}
        </div>

        <div
          style={{
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            gap: "50px",
          }}>
          <button
            onClick={async () => {
              await axios.put(`http://127.0.0.1:5000/subers/${element._id}`, {
                powderNumber: (+element.powderNumber + 1).toString(),
              });
              getData();
            }}
            style={{
              background: "#2FAE7B",
              border: "none",
              borderRadius: "12px",
              color: "white",
              cursor: "pointer",
              padding: "12px 20px",
              fontSize: "15px",
            }}>
            +
          </button>
          <span
            style={{
              background: "#E8F7F1",
              color: "#2FAE7B",
              padding: "8px 16px",
              borderRadius: "10px",
              fontWeight: "bold",
              fontSize: "20px",
            }}>
            {element.powderNumber}
          </span>
          <button
            onClick={async () => {
              await axios.put(`http://127.0.0.1:5000/subers/${element._id}`, {
                powderNumber:
                  element.powderNumber === "0"
                    ? "0"
                    : (+element.powderNumber - 1).toString(),
              });
              getData();
            }}
            style={{
              background: "#ae2f2fff",
              border: "none",
              borderRadius: "12px",
              color: "white",
              cursor: "pointer",
              padding: "12px 20px",
              fontSize: "15px",
            }}>
            -
          </button>
        </div>
      </div>
    );
  });
  return (
    <div
      style={{
        width: "100%",
        padding: "30px",
        boxSizing: "border-box",
        overflowY:"auto"
      }}>
      {/* Title */}
      <h2
        style={{
          marginBottom: "20px",
          color: "#333",
        }}>
        إدارة أكياس الطحين
      </h2>

      {/* Table Container */}
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}>
        {/* Table Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            padding: "16px 24px",
            background: "#F4F5F7",
            fontWeight: "bold",
            color: "#555",
            fontSize: "15px",
          }}>
          <div>اسم المشترك</div>
          <div style={{ textAlign: "center" }}>عدد أكياس الطحين</div>
        </div>

        {/* Table Row */}

        {dataToView}
      </div>
    </div>
  );
}
