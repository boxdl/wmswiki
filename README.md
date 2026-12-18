# WMS 副本 Wiki（纯静态前端）

本目录是完全静态的站点（HTML/CSS/JS + JSON 数据快照），无后端、无数据库，直接挂 GitHub Pages。
访问地址：`https://wiki.wanys.xyz/`（本目录 `CNAME` 已写好）。

## 页面

- `index.html` 副本图鉴（13 张图 / 12 层）
- `maps/<id>.html` 单张副本 6 关详情
- `bosses.html` 12 层 BOSS 与技能
- `mechanics.html` 机制说明
- `records.html` 速通榜（生成时快照）
- `progress.html` 冒险等级榜（生成时快照）
- `faq.html` 常见问题
- `search.html` 全站搜索（纯前端 JS）
- `assets/search.js` 搜索脚本（内嵌索引，无网络请求）

## 数据怎么更新

站点内容是生成时从服务器 YAML 生成的快照；游戏里破纪录/升级后重新生成并推送即可：

```sh
python3 /tmp/opencode/bot/gen_wiki.py
cd /home/wanys/wms26/wiki && git add -A && git commit -m "Update wiki" && git push
```

本地预览：`sh /home/wanys/wms26/wiki/serve.sh 8080`，或直接浏览器打开 `index.html`。

## 挂 GitHub Pages（自定义域名 wiki.wanys.xyz）

目录里已带 `CNAME`（内容 `wiki.wanys.xyz`）、`.nojekyll`、`.github/workflows/pages.yml`。

1. 在 GitHub 新建空仓库（例如 `wms-wiki`），推送本目录：
   ```sh
   sh /tmp/opencode/bot/publish_wiki.sh git@github.com:<你的用户名>/wms-wiki.git
   ```
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**，Custom domain 填 `wiki.wanys.xyz`，保存后等几分钟勾 Enforce HTTPS。
3. Cloudflare DNS 加记录：
   - Type `CNAME`，Name `wiki`，Target `<你的用户名>.github.io`
   - 代理状态建议先 **DNS only（灰云）**，等 GitHub 证书签发成功后再决定是否开橙云（开了要设 SSL/TLS 为 Full (strict)）。
   - 若已有 `*.wanys.xyz` 通配记录，确保 `wiki` 精确记录优先。
4. 等 Actions 跑完，访问 `https://wiki.wanys.xyz/`。
5. 仓库主分支不是 `main` 时改 `.github/workflows/pages.yml` 的 `branches`；换域名时改 `CNAME`（或 `WMS_WIKI_DOMAIN=xxx python3 gen_wiki.py`）。

## 防剧透约定

- 隐藏彩蛋/符文石只写“每局随机刷新”，不写关卡和坐标。
- 速通榜只显示玩家名与用时，不显示彩蛋发现者。
