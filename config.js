// 學習打卡看板公開版設定
// apiUrl：Apps Script web app 部署後的 /exec URL（部署後填入）
// idioms：成語小故事（小朋友版）音檔，file 為同站路徑（audio/*.b64.txt，
// 由 sw.js 解碼成 audio/*.mp3 串流播放）；driveId 為 Drive 備份參考。
window.STUDYBOARD_CONFIG = {
  apiUrl: "https://script.google.com/macros/s/AKfycbyPc8oBq04-aD-ZJTwZnwGMta4FxhiZDhkNIVgKiyYIOYKXZK9ZjU64RyuonB9_rzAl/exec",
  idioms: [
    { date: "2026-12-26", title: "濫竽充數", file: "audio/idiom-2026-12-26", driveId: "" },
    { date: "2026-12-25", title: "狐假虎威", file: "audio/idiom-2026-12-25", driveId: "" },
    { date: "2026-12-24", title: "刻舟求劍", file: "audio/idiom-2026-12-24", driveId: "" },
    { date: "2026-12-23", title: "井底之蛙", file: "audio/idiom-2026-12-23", driveId: "12pqQER9a_WWc7YF_IabFHWJg0t3Z6H7d" },
    { date: "2026-12-22", title: "揠苗助長", file: "audio/idiom-2026-12-22", driveId: "1_p6ZYRUjvkFCEcOlWJDDr4U88Hr2-vkz" },
    { date: "2026-12-21", title: "亡羊補牢", file: "audio/idiom-2026-12-21", driveId: "14IU5PpNEhB4Q4H-a0bIDN5UI7z4KAx9b" },
    { date: "2026-12-20", title: "畫蛇添足", file: "audio/idiom-2026-12-20", driveId: "1Bksg8Q0ggDr7sLKTU73p6DNCjCFEVWk4" }
  ]
};
