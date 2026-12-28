# 翻译概论 · Introduction à la traductologie

研究型硕士研究生课程。以汉法译例和翻译学文献为起点，从观察、提问逐步走向研究设计。

[课程首页](https://chenfangchongqing-dev.github.io/traductologie/) · [研讨专题](https://chenfangchongqing-dev.github.io/traductologie/#seminars) · [概念索引](https://chenfangchongqing-dev.github.io/traductologie/#terms) · [文献导读](https://chenfangchongqing-dev.github.io/traductologie/#readings)

## 课程维护

- `course.js` 集中存放研讨专题、概念与书目。增加专题时，沿用既有条目的字段，使用新的整数 id，并将同名 WebP 插图存入 `assets/`。保留旧 id 可保持分享链接和个人笔记的对应关系。
- 专题的 `terms` 和 `refs` 分别引用概念和书目的短名。概念索引、关联专题、文献筛选和全站搜索随课程内容自动生成。
- `index.html` 是课程介绍和首页框架。`style.css` 控制桌面、手机和打印排版。`app.js` 负责阅读、检索和笔记。网站由 GitHub Pages 从 main 分支根目录直接发布，无需编译。
- 单讲可用 `#seminar/1` 这样的地址分享，末尾再加 `/1` 至 `/5` 可直达译例、讲义、研究设计、概念或书目。

## 材料与笔记

各专题的教学情境和短译例供研讨使用，不代表实证数据。各项文献均标出作者、出处与访问方式。网页插图为本课程使用人工智能生成。站点不收集学生笔记，笔记只保存在浏览器本地，可自行导出为 Markdown 文档。

## 翻译史词典

[术语及文献检索](https://chenfangchongqing-dev.github.io/traductologie/dictionnaire/)提供法汉查词及作者、题名、年份反查。以 `?terme=retraduction` 分享一个词条。检索为空时不返回列表。检索用的中文词目是课程暂译，导读由课程编写。

词典依据 Jean Delisle 与 Charles Le Blanc、Alain Otis 合作的 *Notions d’histoire de la traduction*（Presses de l’Université Laval，2021）。印刷页 17–469 为词条，471–507 为书目。作者在第 9 页统计 855 个术语、1,032 个概念。此版按排印词头建立 858 个独立检索入口。

`dictionnaire/index-data.js` 为词目、检索译名及页码索引。关联 ID 与稳定数组位置对应，从 1 计数。新增项在末尾追加，保留旧序。正文由后端按完整法语词头单条返回。前端只使用可公开的访问密钥，调用者不能直接读取数据表。请勿将正文数据、导入脚本或管理密钥提交到本仓库。

`sources.js` 为书目和引注对应关系，`locators.js` 存有出处明确的引文定位，`lectures.js` 关联课程导读与专题。自动匹配可能遗漏省略引注及异体拼写。正式引用前应核对原版。
