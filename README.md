# 小雲的天氣預覽

公開預覽固定以台北信義區為例，只看明天的預報摘要。個人早報由 Worker 依各自選擇或私密設定的預設區產生。更新程式或手動執行 GitHub Actions 時，使用[主程式固定版本](https://github.com/turtlelalala/XiaoYun-Line-bot/tree/d9ae2e0af77bf09ae0bdf09a563676bb4dd268d5)的天氣卡片。日期按台北時間計算。

首選[中央氣象署鄉鎮預報](https://www.cwa.gov.tw/V8/C/W/Town/Town.html?TID=6300200)。取不到完整資料時顯示 [Open-Meteo](https://open-meteo.com/) 的來源。兩邊都失敗時，工作會明確報錯。此處在 Node 執行。要確認正式 Worker 能取得預報，請在早報備援庫執行 `weather`。

這裡沒有收件名單、LINE 憑證或廣播排程。實際投遞由 Worker 與[早報備援庫](https://github.com/turtlelalala/XiaoYun-Line-bot-Pusher)負責。改版時同步更新 workflow 的主程式版本與上方連結。用 Node 24 將該版本放在 core 目錄後，執行 `node preview.mjs` 可在本機驗證。
