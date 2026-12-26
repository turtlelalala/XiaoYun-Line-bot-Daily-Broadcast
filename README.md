# 小雲的天氣預覽

想知道小雲明天會怎麼提醒你帶傘？這個專案只印出**台北信義區明天的天氣摘要**，日期以台北時間計算。沒有收件名單、LINE 憑證或定時廣播。

[小雲主程式](https://github.com/turtlelalala/XiaoYun-Line-bot) · **天氣預覽** · [校曆與假日預覽](https://github.com/turtlelalala/XiaoYun-Line-bot-Holiday-Broadcast) · [早報備援](https://github.com/turtlelalala/XiaoYun-Line-bot-Pusher)

## 從輸出讀懂雨段

以下使用合成預報資料，假設今天是 2026 年 12 月 22 日。內容由 [preview.mjs](preview.mjs) 的通知摘要產生。

```text
台北・信義區 12/23　09:00–15:00 容易下雨　15 點後降雨機率 15%。　13–19°C　Open-Meteo
```

三個地方值得看。第一是容易遇雨的**時間**，第二是時段前後的**機率變化**，最後是**資料來源**。雨段由相鄰的高機率區間合併而成，中間有空檔就會拆開。看到 09:00–15:00，不代表這六個小時一定都在下雨。

## 如何執行

[GitHub Actions](.github/workflows/daily_xiaoyun_broadcast.yml) 在推送或手動執行時，取用[固定版本的主程式][core]，用 Node.js 24 產生摘要。在 Actions 的 `Preview public content only` 步驟可見結果。

若要在本機確認，先進入本庫根目錄，使用 Git 和 Node.js 24。第一次準備 `core/` 時請用沒有同名資料夾的工作副本。以下指令從工作流程取得版本，若下載或切換失敗會停止。

```sh
ref=$(awk '$1 == "ref:" {print $2}' .github/workflows/daily_xiaoyun_broadcast.yml) &&
git clone --no-checkout https://github.com/turtlelalala/XiaoYun-Line-bot.git core &&
git -C core checkout --detach "$ref" &&
node preview.mjs
```

之後只要執行 `node preview.mjs`。預覽會連線取得公開預報，無需安裝 npm 套件。請勿提交本機的 `core/`。若需離線檢查預報解析規則，下載核心後，在本庫根目錄執行 `node --test core/test/forecast.test.mjs`。

## 資料來源與排錯

```mermaid
flowchart TD
    A["台北時間的明天"] --> B{"中央氣象署分時資料完整？"}
    B -->|是| C["使用氣象署預報"]
    B -->|否| D{"Open-Meteo 可用？"}
    D -->|是| E["使用備援來源"]
    D -->|否| X["結束並回報錯誤"]
    C --> R["組合天氣卡並印出摘要"]
    E --> R
```

| 看到的狀況 | 先檢查 |
| --- | --- |
| 摘要末尾是 Open-Meteo | [中央氣象署鄉鎮預報](https://www.cwa.gov.tw/V8/C/W/Town/Town.html?TID=6300200)取不到完整資料時會改用 [Open-Meteo](https://open-meteo.com/)。兩個來源不混算。 |
| 找不到核心模組 | 確認 `core/src/digest.mjs` 存在，再核對 `git -C core rev-parse HEAD` 與 workflow 的 `ref`。 |
| `No weather preview available` | 沒有產生可用的天氣卡或摘要。先檢查連線與兩個來源，再看核心的 `src/forecast.mjs`。 |
| 預覽成功，但想確認正式環境 | 這裡驗證的是 Node.js。正式 Worker 的當日預報可透過[早報備援的 weather 檢查](https://github.com/turtlelalala/XiaoYun-Line-bot-Pusher#如何驗證)驗證，會連到正式服務。 |

實際早報由主程式的 Worker 和早報備援負責。更新核心時請一併核對 workflow 的 `ref` 與本文的[核心版本連結][core]。

[core]: https://github.com/turtlelalala/XiaoYun-Line-bot/tree/61d81798f0e04626d33ddc97a3ed55b766ae41bb
