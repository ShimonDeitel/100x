const { app, BrowserWindow, Menu, shell, ipcMain, Notification } = require('electron')
const path = require('path')
const isDev = process.env.NODE_ENV === 'development'

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#000000',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'assets/icon.png'),
    show: false,
  })

  const url = isDev ? 'http://localhost:3000' : 'http://localhost:3000'
  mainWindow.loadURL(url)

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  const template = [
    {
      label: '100x',
      submenu: [
        { label: 'About 100x', role: 'about' },
        { type: 'separator' },
        { label: 'Preferences', accelerator: 'Cmd+,', click: () => mainWindow.loadURL(url + '/settings') },
        { type: 'separator' },
        { label: 'Hide 100x', role: 'hide' },
        { label: 'Quit 100x', accelerator: 'Cmd+Q', role: 'quit' }
      ]
    },
    {
      label: 'File',
      submenu: [
        { label: 'New App', accelerator: 'Cmd+N', click: () => mainWindow.loadURL(url + '/builder') },
        { label: 'My Apps', accelerator: 'Cmd+Shift+A', click: () => mainWindow.loadURL(url + '/apps') },
      ]
    },
    { label: 'Edit', submenu: [
      { role: 'undo' }, { role: 'redo' }, { type: 'separator' },
      { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }
    ]},
    { label: 'View', submenu: [
      { role: 'reload' }, { role: 'forceReload' }, { type: 'separator' },
      { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' }, { type: 'separator' },
      { role: 'togglefullscreen' }
    ]},
    { label: 'Window', submenu: [
      { role: 'minimize' }, { role: 'zoom' }, { type: 'separator' }, { role: 'front' }
    ]},
    { label: 'Help', submenu: [
      { label: 'Documentation', click: () => shell.openExternal('https://use100x.vercel.app/docs') },
      { label: 'Contact Support', click: () => shell.openExternal('mailto:support@100x.build') }
    ]}
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

ipcMain.on('build-complete', (event, { appName, status }) => {
  new Notification({
    title: status === 'success' ? `${appName} is ready!` : `${appName} build failed`,
    body: status === 'success' ? 'Your app has been submitted to the App Store.' : 'Check the build log for details.',
  }).show()
})

app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })
