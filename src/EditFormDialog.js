/** @format */

import { DialogContext } from "./dialogContext";
import { useContext, useState, useEffect } from "react";
import { SellectedIdContext } from "./SellectedIdContext";
import { GetDataContext } from "./getDataContext";
import { SnacksContext } from "./SnacksContext";
import axios from "axios";
import Slide from "@mui/material/Slide";
function SlideTransition(props) {
  return <Slide {...props} direction='up' />;
}
export default function EditFormDialog({ isVisible }) {
  const { dialogsVis, setDialogsVis } = useContext(DialogContext);
  const { sellectedId } = useContext(SellectedIdContext);
  const getData = useContext(GetDataContext);
  // ===== State الحقول =====
  const [inputs, setInputs] = useState({
    name: "",
    phone: "",
    powder: "",
    subPeriod: "",
    loafs: "",
  });

  // ===== جلب بيانات المشترك عند فتح الفورم =====
  useEffect(() => {
    if (isVisible && sellectedId) {
      axios
        .get(`http://127.0.0.1:5000/subers/${sellectedId}`)
        .then((res) => {
          const data = res.data;
          setInputs({
            name: data.name || "",
            phone: data.phoneNumber || "",
            powder: data.powderNumber || "",
            subPeriod: data.subPeriodInMonths || "",
            loafs: data.loafs || "",
          });
        })
        .catch((err) => console.log(err));
    }
  }, [isVisible, sellectedId]);
  const { handleClick, setSnackContent } = useContext(SnacksContext);
  if (!isVisible) return null;
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
      }}>
      {/* Overlay */}
      <div
        onClick={() => setDialogsVis({ ...dialogsVis, editForm: false })}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(4px)",
        }}
      />

      {/* Dialog */}
      <div
        style={{
          position: "relative",
          background: "#FFFFFF",
          width: "560px",
          padding: "20px",
          borderRadius: "0px 0px 24px 24px",
          boxSizing: "border-box",
          boxShadow: "0 20px 45px rgba(0,0,0,0.2)",
          zIndex: 2,
          maxHeight: "570px",
        }}>
        <h3 style={{ color: "#6F3DC1", marginBottom: "10px" }}>
          تعديل بيانات المشترك
        </h3>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}>
          {[
            { label: "الاسم", key: "name" },
            { label: "رقم الهاتف", key: "phone" },
            { label: "عدد أكياس الطحين", key: "powder" },
            { label: "مدة الاشتراك (شهر)", key: "subPeriod" },
            { label: "عدد الرغفان المستحقة", key: "loafs" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                marginBottom: "14px",
                display: "flex",
                flexDirection: "column",
                width: "300px",
              }}>
              <label style={{ fontSize: "14px", color: "#444" }}>
                {item.label}
              </label>
              <input
                type='text'
                value={inputs[item.key]}
                onChange={(e) =>
                  setInputs({ ...inputs, [item.key]: e.target.value })
                }
                style={{
                  padding: "12px 14px",
                  fontSize: "15px",
                  border: "1.5px solid #DDD",
                  borderRadius: "8px",
                  outline: "none",
                  marginTop: "6px",
                }}
              />
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "25px",
            justifyContent: "center",
          }}>
          <button
            onClick={() => setDialogsVis({ ...dialogsVis, editForm: false })}
            style={{
              marginRight: "10px",
              background: "#F2F2F7",
              border: "none",
              borderRadius: "12px",
              padding: "12px",
              cursor: "pointer",
              fontSize: "15px",
              width: "200px",
              marginLeft: "10px",
            }}>
            إلغاء
          </button>
          <button
            onClick={async () => {
              const data = {
                name: inputs.name,
                phoneNumber: inputs.phone,
                powderNumber: inputs.powder,
                subPeriodInMonths: inputs.subPeriod,
                loafs: inputs.loafs,
              };
              await axios.put(
                `http://127.0.0.1:5000/subers/${sellectedId}`,
                data
              );
              getData();
              handleClick(SlideTransition);
              setSnackContent("تم تعديل البيانات بنجاح");
              setDialogsVis({ ...dialogsVis, editForm: false });
            }}
            style={{
              background: "linear-gradient(135deg, #8C5ED1, #6F3DC1)",
              border: "none",
              borderRadius: "12px",
              color: "white",
              cursor: "pointer",
              padding: "12px",
              fontSize: "15px",
              boxShadow: "0 6px 15px rgba(140,94,209,0.35)",
              width: "200px",
              marginRight: "10px",
            }}>
            حفظ التعديلات
          </button>
        </div>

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
      </div>
    </div>
  );
}
