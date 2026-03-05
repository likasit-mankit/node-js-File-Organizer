#!/usr/bin/env node
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { EXTENSIONS_MAP } from './extensions.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function organizeDirectory() {
  try {
    const targetDir = process.cwd();

    const files = await fs.readdir(targetDir, { withFileTypes: true });
    for (const file of files) {
      if (file.isDirectory() || file.name === 'main.js' || file.name === 'extensions.js' || file.name === 'package.json' || file.name === 'package-lock.json') {
        continue;
      }
      //file name (ชื่อไฟล์)
      const fileName = file.name;
      //file extension (นามสกุลไฟล์)
      const fileExt = path.extname(file.name).toLowerCase();
      //find target folder (เป้าหมาย)
      const targetFolder = Object.keys(EXTENSIONS_MAP).find(folder => EXTENSIONS_MAP[folder].includes(fileExt)) || 'Others';
      //create folder (สร้างโฟลเดอร์)
      const folderPath = path.join(targetDir, targetFolder);
      //old path (ตำแหน่งเดิม)
      const oldPath = path.join(targetDir, fileName);
      //new path (ตำแหน่งใหม่)
      const newPath = path.join(folderPath, fileName);
      //create folder (สร้างโฟลเดอร์)
      await fs.mkdir(folderPath, { recursive: true });
      //rename (เปลี่ยนชื่อ)
      await fs.rename(oldPath, newPath);
      console.log(`Moved ${fileName} to ${targetFolder}`);
    }
    console.log('Organization complete!');
  } catch (error) {
    console.error('Error organizing directory:', error);
  }

}

organizeDirectory();
