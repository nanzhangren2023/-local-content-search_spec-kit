import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';

let mainWindow: BrowserWindow | null = null;

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const isDev = process.env.NODE_ENV === 'development';

  if (isDev) {
    mainWindow.loadURL('http://localhost:4200');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC 处理器 - 选择文件夹
ipcMain.handle('dialog:selectFolder', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory']
  });
  return result.filePaths[0] || null;
});

// IPC 处理器 - 文件搜索
ipcMain.handle('search:files', async (_event, { keyword, folderPath }: { keyword: string; folderPath: string }) => {
  const results: Array<{ filePath: string; fileName: string; content: string; lineNumber: number }> = [];
  const supportedExtensions = ['.txt', '.md', '.json', '.xml', '.html', '.js', '.ts', '.css', '.yaml', '.yml', '.log', '.csv'];
  const skippedFiles: string[] = [];

  const searchDirectory = (dir: string): void => {
    try {
      const files = fs.readdirSync(dir);

      for (const file of files) {
        const fullPath = path.join(dir, file);

        try {
          const stat = fs.statSync(fullPath);

          if (stat.isDirectory()) {
            searchDirectory(fullPath);
          } else if (stat.isFile()) {
            // 跳过大型文件
            if (stat.size > MAX_FILE_SIZE) {
              skippedFiles.push(fullPath);
              console.log(`[搜索] 跳过大型文件 (${(stat.size / 1024 / 1024).toFixed(2)}MB): ${fullPath}`);
              continue;
            }

            const ext = path.extname(file).toLowerCase();
            if (supportedExtensions.includes(ext)) {
              const content = fs.readFileSync(fullPath, 'utf-8');
              const lines = content.split('\n');

              lines.forEach((line, index) => {
                if (line.toLowerCase().includes(keyword.toLowerCase())) {
                  results.push({
                    filePath: fullPath,
                    fileName: file,
                    content: line.trim(),
                    lineNumber: index + 1
                  });
                }
              });
            }
          }
        } catch (error) {
          // 跳过无权限访问的文件
          console.log(`[搜索] 无权限访问: ${fullPath}`);
        }
      }
    } catch (error) {
      // 跳过无权限访问的目录
      console.log(`[搜索] 无权限访问目录: ${dir}`);
    }
  };

  searchDirectory(folderPath);
  return { results, skippedFiles: skippedFiles.length };
});