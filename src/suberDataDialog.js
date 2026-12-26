/** @format */
import { DialogContext } from "./dialogContext";
import { useContext } from "react";
import { DataContext } from "./dataContext";
import { SellectedIdContext } from "./SellectedIdContext";
export default function SuberDataDialog({ isVisible }) {
  const { dialogsVis, setDialogsVis } = useContext(DialogContext);
  const data = useContext(DataContext);
  const { sellectedId } = useContext(SellectedIdContext);
  let userWithSellectedId = data.filter((element) => {
    return element._id === sellectedId;
  });
  const today = new Date();
  const userSubDate = new Date(userWithSellectedId[0]?.subDate);
  const mSeconds = today - userSubDate;
  const seconds = mSeconds / 1000;
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const days = hours / 24;
  const remainDays = parseInt(30 - days);
  console.log(userWithSellectedId);
  if (isVisible) {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <div
          onClick={() => {
            setDialogsVis({ ...dialogsVis, suberData: false });
          }}
          style={{
            position: "absolute",
            width: "100vw",
            height: "100vh",
            background: "rgba(0, 0, 0, 0.78)",
          }}></div>
        <div
          style={{
            position: "absolute",
            width: "500px",
            height: "500px",
            display: "flex",
            flexDirection: "column",
            background: "white",
            borderRadius: "30px",
          }}>
          <h1>عملية بيع</h1>
          <hr style={{ width: "100%" }} />
          <h1>{userWithSellectedId[0].name}</h1>
          <h1>
            {remainDays <= 0 ? 0 : userWithSellectedId[0].loafs}رغيف متبقي{" "}
          </h1>
          <h1>
            {remainDays <= 0 ? (
              <span>اشتراك منتهي الصلاحية</span>
            ) : (
              <span>{remainDays}يوم متبقي لانتهاء الاشتراك </span>
            )}
          </h1>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <button
              style={{
                background: "#8C5ED1",
                border: "none",
                borderRadius: "10px",
                color: "white",
                cursor: "pointer",
                padding: "10px",
                margin: "10px",
              }}>
              10 رغيف
            </button>
            <button
              style={{
                background: "#8C5ED1",
                border: "none",
                borderRadius: "10px",
                color: "white",
                cursor: "pointer",
                padding: "10px",
                margin: "10px",
              }}>
              20 رغيف
            </button>
            <button
              style={{
                background: "#8C5ED1",
                border: "none",
                borderRadius: "10px",
                color: "white",
                cursor: "pointer",
                padding: "10px",
                margin: "10px",
              }}>
              40 رغيف
            </button>
          </div>
        </div>
      </div>
    );
  }
}
