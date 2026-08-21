import fs from "fs";
import path from "path";

const visualsDir = "d:/youtube_business_&_finance_channel/video_03_daily_update/visuals";

const subfolders = fs.readdirSync(visualsDir).filter(f => {
  return fs.statSync(path.join(visualsDir, f)).isDirectory();
});

console.log("Found subfolders:", subfolders);

let totalMoved = 0;

for (const sub of subfolders) {
  const subPath = path.join(visualsDir, sub);
  const files = fs.readdirSync(subPath).filter(f => {
    const filePath = path.join(subPath, f);
    return fs.statSync(filePath).isFile() && (f.endsWith(".mp4") || f.endsWith(".png") || f.endsWith(".jpg"));
  });

  console.log(`\nProcessing ${sub} (${files.length} files)...`);

  for (const file of files) {
    const ext = path.extname(file);
    const baseNum = path.basename(file, ext); // e.g. "01"
    
    // Sub-sub folder name with folder name and video number: e.g. "intro_01", "segment_01_fed_reverse_repo_01"
    const subSubDirName = `${sub}_${baseNum}`;
    const targetDir = path.join(subPath, subSubDirName);
    
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const srcPath = path.join(subPath, file);
    const destPath = path.join(targetDir, file);

    fs.renameSync(srcPath, destPath);
    console.log(`  Moved: ${file} -> ${subSubDirName}/${file}`);
    totalMoved++;
  }
}

console.log(`\n🎉 Total files moved into sub-sub folders: ${totalMoved}`);
