import fs from "fs";

let infoContent = fs.readFileSync("d:/youtube_business_&_finance_channel/video_03_daily_update/info.md", "utf8");

// Regex replace pattern: visuals/(subfolder)/(XX.mp4) -> visuals/(subfolder)/(subfolder)_(XX)/(XX.mp4)
infoContent = infoContent.replace(/visuals\/([a-zA-Z0-9_]+)\/(\d{2}\.mp4)/g, "visuals/$1/$1_$2/$2");

fs.writeFileSync("d:/youtube_business_&_finance_channel/video_03_daily_update/info.md", infoContent, "utf8");
console.log("✅ info.md links updated to match new sub-sub folder paths!");
