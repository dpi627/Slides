# Cloudflare 免費服務入門 — 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `cloudflare-free-stack` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 設計 | [DESIGN.md](DESIGN.md) |
| 最後更新 | 2026-11-16 |

## 1. 範圍
**要回答：** Cloudflare 是什麼、工程師為何需要、如何用零成本開始；五大核心 Workers／Pages／KV／D1／R2 之用途、免費額度、部署步驟、最小可執行程式碼；其他推薦服務；資料選型及風險。

**不在範圍：** 企業方案比較、付費計費模擬、完整 Zero Trust 教學、讓簡報本身部署到 Cloudflare、提供真正的雲端帳號 API 金鑰。

## 2. 參考資料（官方優先）
| 資料 | 來源 | 用途 |
|---|---|---|
| Workers limits | https://developers.cloudflare.com/workers/platform/limits/ | 100,000 req/day；10ms CPU |
| Workers Static Assets | https://developers.cloudflare.com/workers/static-assets/ | 新 SPA 的選項 |
| Workers get started | https://developers.cloudflare.com/workers/get-started/guide/ | C3／Wrangler |
| Pages limits | https://developers.cloudflare.com/pages/platform/limits/ | 500 builds/month；20K assets |
| Pages Git integration | https://developers.cloudflare.com/pages/configuration/git-integration/ | GitHub／GitLab |
| KV limits | https://developers.cloudflare.com/kv/platform/limits/ | 單鍵寫入頻率 |
| KV pricing | https://developers.cloudflare.com/kv/platform/pricing/ | 日讀寫與 1 GB |
| KV get started | https://developers.cloudflare.com/kv/get-started/ | Binding |
| KV consistency | https://developers.cloudflare.com/kv/concepts/how-kv-works/ | 最終一致性 |
| D1 limits | https://developers.cloudflare.com/d1/platform/limits/ | 10 DB／500 MB each |
| D1 pricing | https://developers.cloudflare.com/d1/platform/pricing/ | Rows read/written |
| D1 get started | https://developers.cloudflare.com/d1/get-started/ | SQLite／Binding |
| R2 pricing | https://developers.cloudflare.com/r2/pricing/ | Storage／operations／egress |
| Wrangler R2 | https://developers.cloudflare.com/workers/wrangler/commands/r2/ | 建 Bucket |
| Wrangler D1 | https://developers.cloudflare.com/workers/wrangler/commands/d1/ | `d1 execute` 的 local／remote |
| Cloudflare Kumo Logo source | https://github.com/cloudflare/kumo/blob/main/packages/kumo/src/components/cloudflare-logo/cloudflare-logo.tsx | 品牌色參考 |

## 3. 事實查核（2026-11-16）
| 項目 | 結論 | 官方來源 | 日期 |
|---|---|---|---|
| Workers Free | 100,000 requests/day、10ms CPU/request、128 MB，5 cron triggers/account | Workers limits | 2026-11-16 |
| CPU 與 Wall time | 等待網路／KV／DB 反應一般不計入 CPU time | Workers limits | 2026-11-16 |
| Pages Free | 500 builds/month，單次建置 20min、20,000 files、每檔 25 MiB | Pages limits | 2026-11-16 |
| Workers 靜態資產 | 已支援與 Worker 同版部署，初學者也可選 C3 Static site | Workers Static Assets | 2026-11-16 |
| KV Free | 100,000 reads/day、1,000 writes/day、1 GB 儲存，單鍵每秒最多一次寫入 | KV limits／pricing | 2026-11-16 |
| KV 一致性 | 跨節點可能 60 秒或更久才看到修改，不保證同步交易 | KV consistency | 2026-11-16 |
| D1 Free | 5,000,000 rows read/day、100,000 rows written/day、總計 5 GB；最多 10 DB，每 DB 500 MB | D1 pricing／limits | 2026-11-16 |
| R2 Free | Standard: 10 GB-month/month、A 100 萬/月、B 1,000 萬/月、egress free | R2 pricing | 2026-11-16 |
| R2 存取控制 | Bucket 預設私有，不應直接公開備份檔 | R2 create buckets | 2026-11-16 |
| CLI Workers | `npm create cloudflare@latest -- my-api`、`npx wrangler dev`、`npx wrangler deploy` | Workers get started | 2026-11-16 |
| CLI KV | `npx wrangler kv namespace create SETTINGS`；設定 `kv_namespaces` | KV get started | 2026-11-16 |
| CLI D1 | `npx wrangler d1 create personal-db` 與 `--local`／`--remote` | D1 get started／Wrangler D1 | 2026-11-16 |
| CLI R2 | `npx wrangler r2 bucket create personal-files` | Wrangler R2 | 2026-11-16 |
| 品牌色 | Kumo Source: `#FF5E1F`, `#FF9911`, `#404041` | Cloudflare Kumo | 2026-11-16 |

## 4. 發現與注意
1. Pages 適合 Git 自動部署，但官方最新文件也推薦 Workers Static Assets；介紹兩者，不錯誤宣稱 Pages 為唯一前端選項。
2. 免費 D1 的「rows read」不是 API 呼叫數，掃描大量資料仍會耗額度。
3. KV 最終一致性，不能設計成交易資料庫或頻繁同鍵更新。
4. R2 不等於免費的無上限雲端硬碟，超額有潛在費用且要區分 Standard／Infrequent Access。
5. C# 端以 HTTP 呼叫 Workers；不要暗示 ASP.NET Core 程式原封不動可部署於 Workers。
6. 使用三裝置×96 次／日＝288 次上報的示例；只是容量估算，不代表多裝置寫同鍵的衝突已解決。
7. 簡報內 CLI 與示範程式碼僅作教學，不會執行或提供 Cloudflare 權限。

## 5. 完成確認
- [x] 範圍已依受眾訂好
- [x] 參考資料與官方來源已列出
- [x] 指令、版本、免費配額與限制已查核
- [x] 簡報主軸沒有未查核且影響結論的關鍵資料
