/** @format */
import { useContext, useState } from "react";
import { DataContext } from "./dataContext";

export default function GenerateQRCode() {
  const data = useContext(DataContext);
  const [search, setSearch] = useState("");
  const [searchedData, setsearchedData] = useState([]);

  function searchProcess(word) {
    let searchedData = [];
    for (let i = 0; i < data.length; i++) {
      if (data[i].name.includes(word)) {
        searchedData.push(data[i]);
      }
    }
    setsearchedData(searchedData);
  }

  const subers = search === "" ? data : searchedData;

  const dataToView = subers.map((element) => {
    const endSubMs = +new Date(element.subDate) + 2592000000;
    const endSubDate = new Date(endSubMs).toISOString().split("T")[0];

    return (
      <div
        key={element._id}
        style={{
          display: "flex",
          justifyContent: "space-around",
          margin: "10px",
          padding: "12px",
          boxSizing: "border-box",
          background: "#F5F3FA",
          borderRadius: "12px",
          color: "#333",
          borderLeft: "5px solid #2FAE7B", 
          boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
 
        }}
      >
        <div style={{
            fontSize:"30px",
            fontWeight:"bold",
            alignContent:"center",
            width:"50%",
        }}>{element.name}</div>
        <div style={{
            width:"50%",
            alignContent:"center"
        }}>
            <img src={element.qrCode} alt="QRCode" width={150}></img>
        </div>
      </div>
    );
  });

  return (
    <div
      style={{
        width: "80%",
        overflowY: "auto",
        padding: "15px",
        background: "#FAFAFC",
      }}
    >
      <label
        style={{
          fontWeight: "600",
          color: "#1E8F62", 
        }}
      >
        بحث:
      </label>

      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          searchProcess(e.target.value);
        }}
        style={{
          padding: "12px 14px",
          fontSize: "16px",
          border: "1.5px solid #D0D5DD",
          borderRadius: "8px",
          outline: "none",
          margin: "10px",
          background: "#fff",
        }}
        type="text"
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          margin: "10px",
          padding: "12px",
          background: "#8C5ED1", 
          borderRadius: "12px",
          color: "white",
          fontWeight: "600",
          boxShadow: "0 4px 10px rgba(140,94,209,0.3)",
        }}
      >
        <div>الاسم</div>
        <div>QRCode</div>
        
      </div>

      {dataToView}
    </div>
  );
}
