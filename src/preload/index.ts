import { contextBridge, ipcRenderer } from 'electron';

export interface SearchResult {
  filePath: string;
  fileName: string;
  content: string;
  lineNumber: number;
}

const electronAPI = {
  selectFolder: (): Promise<string | null> => ipcRenderer.invoke('dialog:selectFolder'),
  searchFiles: (keyword: string, folderPath: string): Promise<SearchResult[]> =>
    ipcRenderer.invoke('search:files', { keyword, folderPath })
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

declare global {
  interface Window {
    electronAPI: typeof electronAPI;
  }
}