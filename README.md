# cntizihub.blog — CN梯子百科与知识库（纯 HTML + 原生 CSS）

面向普通读者的「百科全书、教程与知识库」纯静态网站，围绕 **机场梯子推荐** 与网络代理核心主题，提供知识百科条目、按场景推荐、多维度排行、深度测评、客户端使用教程与专题博客文章。

## 一、技术特点

- **零构建器、零外部框架**：纯语义化 HTML5 + 原生 CSS（`css/style.css`）+ 极简原生 JS（仅用于移动端菜单折叠与离线站内搜索），页面秒开。
- **严格相对路径规范**：全站所有 CSS、JS、SVG 配图、Favicon 与站内跳转链接一律采用标准相对路径（如 `css/style.css`、`../css/style.css`、`wiki/index.html`、`../recommend/index.html`），**严禁以 `/` 开头的根绝对路径**。
- **双模式完美运行**：直接双击根目录 `index.html`（`file://` 协议）即可本地完整预览、跳转与站内搜索；直接上传整目录至任意静态托管平台即可上线 `https://cntizihub.blog`。

## 二、目录结构与页面路径

| 栏目 / 页面 | 本地相对路径 | 上线访问路径 |
| --- | --- | --- |
| 首页 | `index.html` | `https://cntizihub.blog/` |
| 知识库与百科条目 | `wiki/index.html`、`wiki/*.html` | `https://cntizihub.blog/wiki/` |
| 机场梯子推荐 | `recommend/index.html` | `https://cntizihub.blog/recommend/` |
| 机场排行 | `rankings/index.html` | `https://cntizihub.blog/rankings/` |
| 机场测评 | `reviews/index.html`、`reviews/*.html` | `https://cntizihub.blog/reviews/` |
| 使用教程 | `tutorials/index.html`、`tutorials/*.html` | `https://cntizihub.blog/tutorials/` |
| 博客文章 | `blog/index.html`、`blog/*.html` | `https://cntizihub.blog/blog/` |
| 分类归档页 | `categories/index.html`、`categories/*.html` | `https://cntizihub.blog/categories/` |
| 站内搜索 | `search/index.html` | `https://cntizihub.blog/search/` |
| 关于 / 联系 / 隐私 | `about/index.html`、`contact/index.html`、`privacy/index.html` | `/about/`、`/contact/`、`/privacy/` |
| 404 页面 | `404.html` | `https://cntizihub.blog/404.html` |
| 新文章标准模板 | `templates/article-template.html` | 仅供复制新建页面使用 |
| 站点地图与抓取规则 | `sitemap.xml`、`robots.txt` | `/sitemap.xml`、`/robots.txt` |

## 三、新增内容与日常维护

1. 复制 `templates/article-template.html` 到目标栏目目录（如 `wiki/`、`tutorials/`、`reviews/`、`blog/`）并重命名为英文短横线文件名。
2. 修改 `<title>`、`<meta name="description">`、`<link rel="canonical">` 与正文内容，站内链接保持相对路径（如 `../recommend/index.html`）。
3. 将新页面卡片同步添加到对应栏目的 `index.html`、对应分类页、`js/search-data.js` 和 `sitemap.xml`。

## 四、直接部署到 `cntizihub.blog`

无需安装 Node.js 或执行任何构建命令：

- **Cloudflare Pages**：直接拖拽上传整个目录，或连接 Git 仓库（Build command 留空，Build output directory 填 `.`），绑定自定义域名 `cntizihub.blog`。
- **Vercel / Netlify / GitHub Pages**：直接作为纯静态根目录部署。
- **Nginx / Caddy 服务器**：将整个文件夹上传至站点根目录，配置 HTTPS 证书及 404 页面指向 `404.html` 即可。
