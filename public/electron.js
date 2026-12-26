const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let mainWindow;
let serverProcess;

function startServer() {
  const serverPath = app.isPackaged
    ? path.join(process.resourcesPath, "server", "index.js")
    : path.join(__dirname, "..", "server", "index.js");

  serverProcess = spawn("node", [serverPath], {
    cwd: path.dirname(serverPath),
    env: { ...process.env, PORT: 5000 },
    stdio: "ignore",
    windowsHide: true
  });
}

function createWindow() {
  if (mainWindow) return;

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      contextIsolation: true
    }
  });

  if (app.isPackaged) {
    mainWindow.loadFile(
      path.join(__dirname, "..", "build", "index.html")
    );
  } else {
    mainWindow.loadURL("http://localhost:3000");
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  startServer();
  setTimeout(createWindow, 4000);
});

app.on("before-quit", () => {
  if (serverProcess) serverProcess.kill();
});
