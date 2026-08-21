import fs from "fs";

let infoContent = fs.readFileSync("d:/youtube_business_&_finance_channel/video_03_daily_update/info.md", "utf8");

// Fix `.mp4/` to `/` in folder names
infoContent = infoContent.replace(/_(\d{2})\.mp4\/(\d{2}\.mp4)/g, "_$1/$2");

fs.writeFileSync("d:/youtube_business_&_finance_channel/video_03_daily_update/info.md", infoContent, "utf8");
console.log("✅ Fixed path links in info.md!");
