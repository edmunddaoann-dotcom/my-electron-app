const { app, BrowserWindow } = require("electron");

console.log("Electron started...");

function createWindow() {
  console.log("Creating window...");

  const win = new BrowserWindow({
    width: 900,
    height: 600,
  });

  win.loadURL("http://localhost:5173");

  win.webContents.openDevTools();
}

app.whenReady().then(() => {
  console.log("App ready");
  createWindow();
});