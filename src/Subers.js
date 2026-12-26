/** @format */
import { DialogContext } from "./dialogContext";
import { DataContext } from "./dataContext";
import { SellectedIdContext } from "./SellectedIdContext";
import { useContext, useState } from "react";

export default function Subers() {
  const { dialogsVis, setDialogsVis } = useContext(DialogContext);
  const { sellectedId, setSellectedId } = useContext(SellectedIdContext);
  const data = useContext(DataContext);
  const [inputs, setInputs] = useState({ name: "", id: "" });
  const [userWillAppear, setUserWillAppear] = useState(null);

  function findUserProcess(name, id) {
    const user = data.filter((el) => el.name === name && el._id === id);
    if (user.length === 0) setUserWillAppear({ name: "لم يتم العثور" });
    else setUserWillAppear(user[0]);
  }

  return (
    <div
      style={{
        width: "100%",
        padding: "30px",
        boxSizing: "border-box",
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflowY: "auto",
      }}>
      {/* Inputs */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "40px",
        }}>
        {[
          { label: "الاسم", key: "name" },
          { label: "ID", key: "id" },
        ].map((item) => (
          <div
            key={item.key}
            style={{ display: "flex", flexDirection: "column" }}>
            <label
              style={{
                marginBottom: "6px",
                fontWeight: "bold",
                color: "#555",
                fontSize: "15px",
              }}>
              {item.label}
            </label>

            <input
              value={inputs[item.key]}
              onChange={(e) => {
                setInputs({ ...inputs, [item.key]: e.target.value });
                if (item.key === "id") setSellectedId(e.target.value);
              }}
              type='text'
              placeholder={item.label}
              style={{
                padding: "14px 16px",
                fontSize: "15px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                minWidth: "220px",
                outline: "none",
                background: "#fafafa",
                transition: "border-color 0.25s ease",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#2FAE7B")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
          </div>
        ))}

        <button
          onClick={() => findUserProcess(inputs.name, inputs.id)}
          style={{
            background: "#8C5ED1",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
            cursor: "pointer",
            padding: "14px 26px",
            fontSize: "15px",
            fontWeight: "bold",
            height: "50px",
            marginTop: "22px",
            transition: "opacity 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}>
          عرض المشترك
        </button>
      </div>

      {/* Result Box */}
      <div
        style={{
          width: "80%",
          background: "#F3F3F5",
          border: "1px solid #ddd",
          borderRadius: "20px",
          padding: "30px",
          color: "#333",
          boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: userWillAppear ? "flex-start" : "center",
          transition: "all 0.3s ease",
        }}>
        {userWillAppear === null ? (
          <div style={{ fontSize: "20px", fontWeight: "bold", color: "#666" }}>
            لا توجد بيانات بعد
          </div>
        ) : (
          <>
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "26px 30px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                margin: "15px",
                width: "400px",
              }}>
              <div
                style={{
                  fontSize: "22px",
                  fontWeight: "600",
                  color: "#6F3DC1",
                  marginBottom: "10px",
                }}>
                معلومات المشترك
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>الاسم</span>
                <span style={{ fontWeight: "500" }}>{userWillAppear.name}</span>
              </div>
              <hr style={{ width: "100%" }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>الهاتف</span>
                <span style={{ fontWeight: "500" }}>
                  {userWillAppear.phoneNumber}
                </span>
              </div>
              <hr style={{ width: "100%" }} />

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>أكياس الطحين</span>
                <span style={{ fontWeight: "500" }}>
                  {userWillAppear.powderNumber}
                </span>
              </div>
              <hr style={{ width: "100%" }} />

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>تاريخ الاشتراك</span>
                <span style={{ fontWeight: "500" }}>
                  {userWillAppear.subDate?.split("T")[0]}
                </span>
              </div>
              <hr style={{ width: "100%" }} />

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>مدة الاشتراك</span>
                <span style={{ fontWeight: "500" }}>
                  {userWillAppear.subPeriodInMonths} شهر
                </span>
              </div>

              <hr style={{ width: "100%" }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>كل الرغفان</span>
                <span style={{ fontWeight: "500" }}>
                  {userWillAppear.subPeriodInMonths * 250}
                </span>
              </div>
              <hr style={{ width: "100%" }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#555" }}>الرغفان المتبقية</span>
                <span style={{ fontWeight: "500" }}>
                  {userWillAppear.loafs}
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "20px",
              }}>
              {[
                { label: "تعديل", key: "editForm" },
                { label: "حذف", key: "delete" },
                { label: "تجديد الاشتراك", key: "reNew" },
                { label: "تواصل", key: "contact" },
              ].map((btn) => (
                <button
                  key={btn.key}
                  disabled={userWillAppear.name === "لم يتم العثور"}
                  onClick={() =>
                    btn.key !== "contact" &&
                    setDialogsVis({ ...dialogsVis, [btn.key]: true })
                  }
                  style={{
                    background:
                      userWillAppear.name === "لم يتم العثور"
                        ? "#ccc"
                        : "#8C5ED1",
                    border: "none",
                    borderRadius: "10px",
                    color: "#fff",
                    cursor:
                      userWillAppear.name === "لم يتم العثور"
                        ? "not-allowed"
                        : "pointer",
                    padding: "14px 26px",
                    fontSize: "15px",
                    minWidth: "150px",
                    fontWeight: "bold",
                    transition: "opacity 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (userWillAppear.name !== "لم يتم العثور")
                      e.currentTarget.style.opacity = "0.85";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "1";
                  }}>
                  {btn.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
