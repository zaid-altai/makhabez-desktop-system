/** @format */

import "./App.css";
import { useState, useEffect } from "react";
import Side from "./Side";
import AdraData from "./AdraData";
import Subs from "./Subs";
import Subers from "./Subers";
import { Routes, Route } from "react-router-dom";
import SuberDataDialog from "./suberDataDialog";
import EditFormDialog from "./EditFormDialog";
import DeleteDialog from "./DeleteDialog";
import ReNewSub from "./ReNewSub";
import { DialogContext } from "./dialogContext";
import { DataContext } from "./dataContext";
import { SellectedIdContext } from "./SellectedIdContext";
import { GetDataContext } from "./getDataContext";
import PowderManagement from "./PowderManagement";
import GenerateQRCode from "./GenerateQRCode";
import axios from "axios";
import { SnacksContext } from "./SnacksContext";
import Snackbar from "@mui/material/Snackbar";
import Fade from "@mui/material/Fade";
import Alert from "@mui/material/Alert";

function App() {
  const [dialogsVis, setDialogsVis] = useState({
    suberData: false,
    editForm: false,
    delete: false,
    reNew: false,
  });
  const [sellectedId, setSellectedId] = useState(null);
  const [data, setData] = useState([]);
  const getData = async () => {
    const res = await axios.get("http://127.0.0.1:5000/subers");
    setData(res.data);
  };
  useEffect(() => {
    getData();
  }, []);
  console.log(data);
  const [state, setState] = useState({
    open: false,
    Transition: Fade,
  });
  const handleClick = (Transition = Fade) => {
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
  const [snackContent, setSnackContent] = useState(null);
  return (
    <SnacksContext.Provider value={{ handleClick, setSnackContent }}>
      <GetDataContext.Provider value={getData}>
        <SellectedIdContext.Provider value={{ sellectedId, setSellectedId }}>
          <DataContext.Provider value={data}>
            <DialogContext.Provider value={{ dialogsVis, setDialogsVis }}>
              <div className='App'>
                <div
                  style={{
                    display: "flex",
                    width: "100vw",
                    height: "100vh",
                    direction: "rtl",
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
                      {snackContent}
                    </Alert>
                  </Snackbar>
                  <Side />
                  <SuberDataDialog isVisible={dialogsVis.suberData} />
                  <EditFormDialog isVisible={dialogsVis.editForm} />
                  <DeleteDialog isVisible={dialogsVis.delete} />
                  <ReNewSub isVisible={dialogsVis.reNew} />
                  <Routes>
                    <Route path='/' element={<AdraData />} />
                    <Route path='subs' element={<Subs />} />
                    <Route path='subers' element={<Subers />} />
                    <Route path='qrcode' element={<GenerateQRCode />} />
                    <Route path='powder' element={<PowderManagement />} />
                  </Routes>
                </div>
              </div>
            </DialogContext.Provider>
          </DataContext.Provider>
        </SellectedIdContext.Provider>
      </GetDataContext.Provider>
    </SnacksContext.Provider>
  );
}

export default App;
