/** @format */
import { useState, useContext } from "react";
import axios from "axios";
import { GetDataContext } from "./getDataContext";
import Snackbar from "@mui/material/Snackbar";
import Fade from "@mui/material/Fade";
import Slide from "@mui/material/Slide";
import Alert from "@mui/material/Alert";
function SlideTransition(props) {
  return <Slide {...props} direction='up' />;
}
export default function NewSubForm() {
  const getData = useContext(GetDataContext);
  const [inputs, setInputs] = useState({
    name: "",
    phone: "",
    powder: "",
    subDate: "",
    subPeriod: "",
    loafs: "",
  });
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
        width: "45%",
        background: "#FFFFFF",
        padding: "25px",
        borderRadius: "18px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
        border: "1px solid #EEE",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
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
            backgroundColor: "#6F3DC1",
            color: "#fff",
            fontWeight: "bold",
            width: "300px",
          }}>
          تم اضافة المشترك 
        </Alert>
      </Snackbar>
      <h3 style={{ color: "#6F3DC1", marginBottom: "20px" }}>
        إضافة مشترك جديد
      </h3>

      {[
        { label: "الاسم", key: "name", type: "text" },
        { label: "رقم الهاتف", key: "phone", type: "text" },
        { label: "عدد أكياس الطحين", key: "powder", type: "text" },
        { label: "تاريخ الاشتراك", key: "subDate", type: "date" },
        { label: "مدة الاشتراك (شهر)", key: "subPeriod", type: "text" },
        { label: "عدد الرغفان المستحقة", key: "loafs", type: "text" },
      ].map((item) => (
        <div key={item.key} style={{ marginBottom: "12px", width: "80%" }}>
          <label style={{ fontSize: "14px", color: "#444" }}>
            {item.label}
          </label>
          <input
            type={item.type}
            value={inputs[item.key]}
            onChange={(e) =>
              setInputs({ ...inputs, [item.key]: e.target.value })
            }
            style={{
              width: "100%",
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
      <button
        onClick={async () => {
          const inputsObj = {
            name: inputs.name,
            phoneNumber: inputs.phone,
            powderNumber: inputs.powder,
            subDate: inputs.subDate,
            subPeriodInMonths: inputs.subPeriod,
            loafs: inputs.loafs,
          };
          await axios.post("http://127.0.0.1:5000/subers", inputsObj);
          getData();
          handleClick(SlideTransition)()
        }}
        style={{
          // width: "100%",
          marginTop: "15px",
          background: "linear-gradient(135deg, #8C5ED1, #6F3DC1)",
          border: "none",
          borderRadius: "12px",
          color: "white",
          cursor: "pointer",
          padding: "12px",
          fontSize: "16px",
          boxShadow: "0 6px 15px rgba(140,94,209,0.35)",
        }}>
        إضافة الاشتراك
      </button>
    </div>
  );
}
