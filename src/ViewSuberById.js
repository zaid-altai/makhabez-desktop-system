/** @format */
import { useContext, useState } from "react";
import { SellectedIdContext } from "./SellectedIdContext";
import { DataContext } from "./dataContext";
import { GetDataContext } from "./getDataContext";
import QrScanner from "./QRScanner";
import axios from "axios";
import Snackbar from "@mui/material/Snackbar";
import Fade from "@mui/material/Fade";
import Slide from "@mui/material/Slide";
import Alert from "@mui/material/Alert";
function SlideTransition(props) {
  return <Slide {...props} direction='up' />;
}

export default function ViewSuberById() {
  const { sellectedId, setSellectedId } = useContext(SellectedIdContext);
  const [sellectedLoafs, setSellectedLoafs] = useState("");
  const data = useContext(DataContext);
  const getData = useContext(GetDataContext);
  const [openCamera, setOpenCamera] = useState(false);
  const subData = data.filter((element) => {
    return element._id === sellectedId;
  });
  console.log(subData);
  const today = new Date();
  const userSubDate = new Date(subData[0]?.subDate);
  const mSeconds = today - userSubDate;
  const seconds = mSeconds / 1000;
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const days = hours / 24;
  const remainDays = parseInt(30 - days);
  const [state, setState] = useState({
    open: false,
    Transition: Fade,
  });
  const handleClick = (Transition) => () => {
    setState({
      open: true,
      Transition,
    });
  };
  const handleClose = () => {
    setState({
      ...state,
      open: false,
    });
  };
  return (
    <div
      style={{
        width: "55%",
        background: "#FFFFFF",
        padding: "25px",
        boxSizing: "border-box",
        borderRadius: "18px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
        border: "1px solid #EEE",
      }}>
      <Snackbar
        open={state.open}
        onClose={handleClose}
        slots={{ transition: state.Transition }}
        autoHideDuration={1200}>
        <Alert
          severity='success'
          variant='filled'
          sx={{
            backgroundColor: "#2FAE7B",
            color: "#fff",
            fontWeight: "bold",
            width: "300px",
          }}>
          تمت عملية البيع بنجاح
        </Alert>
      </Snackbar>
      {openCamera && (
        <QrScanner
          onResult={(id) => {
            console.log("qr", id);
            setSellectedId(id);
            setOpenCamera(false);
          }}
        />
      )}
      <h3 style={{ color: "#6F3DC1", marginBottom: "20px" }}>
        عرض بيانات مشترك
      </h3>

      <label style={{ fontSize: "14px", color: "#444", margin: "5px" }}>
        ID المشترك
      </label>

      <input
        value={sellectedId}
        onChange={(e) => setSellectedId(e.target.value)}
        type='text'
        placeholder='أدخل ID هنا'
        style={{
          width: "60%",
          padding: "12px 14px",
          fontSize: "15px",
          border: "1.5px solid #DDD",
          borderRadius: "8px",
          marginTop: "8px",
          marginBottom: "15px",
        }}
      />

      <button
        onClick={() => {
          setOpenCamera(true);
        }}
        style={{
          width: "100%",
          background: "linear-gradient(135deg, #2FAE7B, #1E8F62)",
          border: "none",
          borderRadius: "12px",
          color: "white",
          cursor: "pointer",
          padding: "12px",
          fontSize: "16px",
          boxShadow: "0 6px 15px rgba(47,174,123,0.35)",
        }}>
        QRCode
      </button>
      {subData[0] ? (
        <>
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "22px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              margin: "20px",
            }}>
            <h2
              style={{
                textAlign: "center",
                color: "#6F3DC1",
                marginBottom: "14px",
              }}>
              عملية بيع
            </h2>

            <hr style={{ border: "1px solid #EEE", marginBottom: "20px" }} />

            <div
              style={{
                fontSize: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}>
              <div style={{ fontWeight: "600" }}>
                الاسم:{" "}
                <span style={{ fontWeight: "400" }}>{subData[0].name}</span>
              </div>

              <div style={{ fontWeight: "600" }}>
                المتبقي:
                <span style={{ fontWeight: "400", marginRight: "6px" }}>
                  {remainDays <= 0 ? 0 : subData[0].loafs} رغيف
                </span>
              </div>

              <div
                style={{
                  color: remainDays <= 0 ? "#C0392B" : "#2FAE7B",
                  fontWeight: "600",
                }}>
                {remainDays <= 0 ? (
                  <span>الاشتراك منتهي الصلاحية</span>
                ) : (
                  <span>{remainDays} يوم متبقي لانتهاء الاشتراك</span>
                )}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                marginTop: "26px",
              }}>
              <button
                onClick={() => {
                  setSellectedLoafs("10");
                }}
                style={{
                  background: sellectedLoafs === "10" ? "#1E8F62" : "#8C5ED1",
                  border: "none",
                  borderRadius: "12px",
                  color: "white",
                  cursor: "pointer",
                  padding: "12px 20px",
                  fontSize: "15px",
                }}>
                10 رغيف
              </button>

              <button
                onClick={() => {
                  setSellectedLoafs("20");
                }}
                style={{
                  background: sellectedLoafs === "20" ? "#1E8F62" : "#8C5ED1",
                  border: "none",
                  borderRadius: "12px",
                  color: "white",
                  cursor: "pointer",
                  padding: "12px 20px",
                  fontSize: "15px",
                }}>
                20 رغيف
              </button>

              <button
                onClick={() => {
                  setSellectedLoafs("40");
                }}
                style={{
                  background: sellectedLoafs === "40" ? "#1E8F62" : "#8C5ED1",
                  border: "none",
                  borderRadius: "12px",
                  color: "white",
                  cursor: "pointer",
                  padding: "12px 20px",
                  fontSize: "15px",
                }}>
                40 رغيف
              </button>
            </div>
            <button
              onClick={async () => {
                let objToEdit = {};
                if (sellectedLoafs === "10") {
                  objToEdit = {
                    loafs: (+subData[0].loafs - 10).toString(),
                  };
                } else if (sellectedLoafs === "20") {
                  objToEdit = {
                    loafs: (+subData[0].loafs - 20).toString(),
                  };
                } else if (sellectedLoafs) {
                  objToEdit = {
                    loafs: (+subData[0].loafs - 40).toString(),
                  };
                }
                await axios.put(
                  `http://127.0.0.1:5000/subers/${sellectedId}`,
                  objToEdit
                );
                getData();
                handleClick(SlideTransition)();
              }}
              style={{
                background: "#2FAE7B",
                border: "none",
                borderRadius: "12px",
                color: "white",
                cursor: "pointer",
                padding: "12px 20px",
                fontSize: "15px",
                margin: "20px",
                width: "300px",
              }}>
              تأكيد
            </button>
          </div>
        </>
      ) : (
        <div
          style={{
            marginTop: "40px",
            textAlign: "center",
            color: "#888",
            fontSize: "18px",
          }}>
          لا توجد بيانات مطابقة لـ "{sellectedId}"
        </div>
      )}
    </div>
  );
}
