#!/usr/bin/env node
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EXTENSIONS_MAP = {
  'Images': ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'],
  'Documents': ['.pdf', '.docx', '.txt', '.xlsx', '.csv', '.json'],
  'Videos': ['.mp4', '.mov', '.avi'],
  'Archives': ['.zip', '.rar', '.7z'],
  'Applications': ['.exe', '.msi'],
  'Others': ['.vsix', '.lock']
};

async function organizeDirectory() {
  try {
    const targetDir = process.cwd();

    const files = await fs.readdir(targetDir, { withFileTypes: true });
    for (const file of files) {
      if (file.isDirectory() || file.name === 'main.js' || file.name === 'package.json' || file.name === 'package-lock.json') {
        continue;
      }
      const fileName = file.name;
      const fileExt = path.extname(file.name).toLowerCase();

      const targetFolder = Object.keys(EXTENSIONS_MAP).find(folder => EXTENSIONS_MAP[folder].includes(fileExt)) || 'Others';

      const folderPath = path.join(targetDir, targetFolder);
      const oldPath = path.join(targetDir, fileName);
      const newPath = path.join(folderPath, fileName);

      await fs.mkdir(folderPath, { recursive: true });
      await fs.rename(oldPath, newPath);
      console.log(`Moved ${fileName} to ${targetFolder}`);
    }
    console.log('Organization complete!');
  } catch (error) {
    console.error('Error organizing directory:', error);
  }

}

organizeDirectory();
