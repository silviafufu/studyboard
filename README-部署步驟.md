# 學習打卡看板公開版 — 部署步驟

架構：GitHub Pages 靜態前台（index.html + config.js）＋ Google Apps Script 後端（Code.gs）＋ Google 試算表存紀錄、Google 雲端硬碟存照片。成語小故事小朋友版音檔放在 Drive「學習打卡看板-成語音檔」資料夾（知道連結者可檢視），config.js 記錄每集的 Drive 檔案 ID。沒有 Muse 帳號的人點連結就能打卡、上傳照片。

## 現況（2026-12-23 晚更新）
- GitHub repo `silviafufu/studyboard` 已建立（public、空 repo，main 分支尚不存在，Pages 未設定）。2026-12-23 試推 index.html＋config.js 時 connector 回 403「Resource not accessible by integration」：studyboard 還不在 Muse GitHub App 可存取的 repo 清單，需 Silvia 在 GitHub 連接設定把 studyboard 加入清單（和 datepicking 那次一樣選 repo），之後 Muse 才能推送並建立 main。
- Apps Script 後端已部署，/exec URL 已填入 config.js 的 apiUrl：https://script.google.com/macros/s/AKfycbyPc8oBq04-aD-ZJTwZnwGMta4FxhiZDhkNIVgKiyYIOYKXZK9ZjU64RyuonB9_rzAl/exec
- 試算表：https://docs.google.com/spreadsheets/d/1Xf5BTK4N5jozY1UN0hqQ6WPqAFbSjkMskqW7CvWqRBQ/edit ；照片資料夾：https://drive.google.com/drive/folders/1zYk8aQf_p9Yqj09uHxo3pXz2zxALsNcC
- 後端已實測（2026-12-23）：bootstrap 回 JSON、20 位成員齊全；API 新增測試打卡含照片成功、bootstrap 查得到、編輯評論成功、刪除成功，測試紀錄已刪乾淨（records 回到 0）。證明沒帳號也能打卡。
- 音檔已上傳 Drive 資料夾「學習打卡看板-成語音檔」（ID 1uG8oGYSTpw-HiqSSEwmEZ9tUK5DiHCLo，已設知道連結者可檢視），4 集小朋友版（12/20 畫蛇添足、12/21 亡羊補牢、12/22 揠苗助長、12/23 井底之蛙），ID 已寫入 config.js。沒有 Hardin 版。成語播放尚未在上線頁面實測。

## 還差的步驟
1. Silvia 把 studyboard 加入 Muse GitHub 可存取清單。
2. Muse 推 index.html、config.js 到 main（建立 main 分支）。
3. 設定 GitHub Pages：repo Settings → Pages → Deploy from a branch / main / root（connector 做不到，需瀏覽器或 Silvia 操作）。預期網址 https://silviafufu.github.io/studyboard/
4. 上線後實測：暱稱進入、新增測試打卡含照片、編輯＋評論、刪除、點播成語小故事。

## 後端重建步驟（備查）
1. 開 https://script.google.com → 新增專案「學習打卡看板後端」，貼入 Code.gs 全文。
2. 執行 `setup` 並授權，會建立試算表「學習打卡看板資料」與 Drive 資料夾「學習打卡看板照片」，種入 20 位成員。
3. 部署 → 網頁應用程式 → 執行身分「我」、誰可以存取「任何人」，複製 /exec URL 填入 config.js 的 apiUrl。

## 之後每天新增成語集數
1. 把當天小朋友版 mp3 上傳到 Drive「學習打卡看板-成語音檔」資料夾（或用 Drive connector 上傳，資料夾已公開檢視，新檔自動繼承）。
2. 在 config.js 的 idioms 最前面加一筆 {date, title, driveId}，推上 GitHub。
（或改在試算表 idioms 分頁加列 date/title/driveId/url，前台會優先讀後端清單。）

## 注意
- 後端 web app 是「任何人」可存取：知道連結的人都能打卡、編輯、刪除任何紀錄（和原站一樣無帳號密碼）。連結不要公開貼到公開版面。
- 照片存 Silvia 的 Drive 並設知道連結者可檢視；前台有提醒上傳前遮蔽個資。

## 音檔上站流程（2026-12-24 起，同站串流）
Drive 跨站連結在 iPhone 播不出（CORP same-site），音檔改放 GitHub Pages 同站：
1. mp3 壓單聲道 48k：`ffmpeg -i in.mp3 -ac 1 -b:a 48k -f mp3 pipe:1 | base64 -w 76 > audio/<name>.b64.txt`
2. 用 GitHub connector push-files 逐檔推送（一次多檔會 413，每檔約 1.6MB 分開推），更新 sync record。
3. 成語：在 config.js idioms 最前面加 `{date, title, file:"audio/idiom-YYYY-MM-DD", driveId}` 並推送 config.js（index.html 已帶 config 版本參數，改 config 時一併更新 ?v=）。
4. 作文評論語音：suggestion 末尾標記改 `[[comment-audio-file:audio/comment-YYYY-MM-DD-<slug>]]`。
5. 播放：sw.js 攔截 audio/*.mp3 解碼回 audio/mpeg（含 Range）；不支援 SW 時前台 fetch .b64.txt 解碼 blob。
