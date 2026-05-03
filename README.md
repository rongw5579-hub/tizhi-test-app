# 中医体质测试 H5

一个基于 `Vite + React + TypeScript + Tailwind CSS` 的手机端优先 H5 网站，用于根据近期身体感受给出体质倾向参考。当前版本为纯前端静态站点，问卷草稿和最近一次结果保存在浏览器 `localStorage`。

## 本地运行

### 1. 电脑本地预览

```bash
cd /Users/wangrong1/Desktop/tizhi_test_app
npm install
npm run dev
```

运行后，终端会显示一个本地地址，通常类似：

```text
http://localhost:5173/
```

把这个地址复制到浏览器里打开，就可以在电脑上预览。

### 2. 本地手机临时预览

```bash
cd /Users/wangrong1/Desktop/tizhi_test_app
npm install
npm run dev -- --host 0.0.0.0
```

然后按下面方式操作：

1. 让手机和电脑连接同一个 Wi‑Fi。
2. 查看终端里显示的 `Network` 地址，通常类似：

```text
http://192.168.x.x:5173/
```

3. 在手机浏览器里打开这个地址。

注意：

- 这种方式只适合你自己临时测试。
- `localhost` 和 `192.168.x.x` 都不是正式公网网址，不能长期发给客户。
- 电脑一关机、断网、切换 Wi‑Fi，地址通常就失效。

## 正式部署前先做什么

正式使用前，建议先做一次本地构建检查：

```bash
npm run build
```

构建成功后会生成 `dist` 文件夹，这就是静态部署平台要上传或发布的内容。

## 正式部署逻辑说明

如果要让客户长期访问，必须把项目部署到线上静态网站平台。

部署成功后你会得到一个：

- `https://` 开头的正式网址

这个网址可以：

- 直接发给客户
- 生成二维码
- 放到公众号、企业微信、朋友圈或海报里

只要以后正式网址不变：

- 二维码就不用重新生成

## GitHub + Vercel 自动部署

这是最推荐的新手方案之一，操作相对顺手，部署也比较快。

### 第一步：在 GitHub 新建仓库

1. 打开 GitHub。
2. 登录你的账号。
3. 新建一个空仓库，例如：`constitution-test-h5`。
4. 不需要提前上传文件，先创建空仓库即可。

### 第二步：本地初始化 Git

如果当前项目还没有初始化 Git，可以在项目目录执行：

```bash
cd /Users/wangrong1/Desktop/tizhi_test_app
git init
```

### 第三步：提交代码

```bash
git add .
git commit -m "Initial H5 constitution test app"
```

### 第四步：把代码推送到 GitHub

请把下面的仓库地址替换成你自己的：

```bash
git remote add origin https://github.com/你的用户名/你的仓库名.git
git branch -M main
git push -u origin main
```

### 第五步：在 Vercel 导入 GitHub 仓库

1. 打开 [Vercel](https://vercel.com/)。
2. 登录账号。
3. 选择 `Add New Project`。
4. 选择你刚刚推送到 GitHub 的仓库。

### 第六步：设置构建命令

填写：

```text
npm run build
```

### 第七步：设置输出目录

填写：

```text
dist
```

### 第八步：部署成功后获得正式 H5 地址

部署完成后，Vercel 会给你一个正式网址，通常是：

```text
https://你的项目名.vercel.app
```

### 第九步：以后每次修改代码并 push 到 GitHub，Vercel 会自动重新部署

更新流程会变成：

1. 本地改代码
2. 提交到 GitHub
3. Vercel 自动重新构建
4. 正式 H5 页面自动更新

### 第十步：如果正式网址不变，二维码不用换

只要继续使用同一个 Vercel 项目和同一个正式域名：

- 二维码可以一直复用

## GitHub + Netlify 自动部署

Netlify 也非常适合这类静态 H5 项目。

### 部署步骤

1. 打开 [Netlify](https://www.netlify.com/)。
2. 登录账号。
3. 选择从 GitHub 导入仓库。
4. 选中当前项目仓库。
5. 在构建设置里填写：

Build command：

```text
npm run build
```

Publish directory：

```text
dist
```

6. 点击部署。
7. 部署成功后，你会得到一个正式的 `https://` 地址。
8. 以后每次 `push` 到 GitHub，Netlify 也会自动重新部署。

## 后续更新流程

以后更新正式 H5，建议按这个顺序操作：

```text
本地修改代码
↓
npm run build 检查
↓
git add .
↓
git commit -m "更新问卷和结果页"
↓
git push
↓
Vercel / Netlify 自动部署
↓
正式 H5 页面更新
↓
二维码不变
```

## 常见问题

### 为什么我的手机能打开，别人打不开？

因为你发出去的是 `192.168.x.x` 局域网地址。

这个地址只有和你在同一个局域网的人才有可能访问，外部客户无法长期打开。正式使用需要部署成线上 `https://` 网址。

### 为什么我更新了代码，手机上还是旧页面？

常见原因有两个：

1. 微信或浏览器缓存了旧页面。
2. 部署平台还没有完成重新发布。

可以这样确认：

1. 关闭页面重新打开。
2. 看页面底部的版本号，例如：`版本：v1.0.0`。

如果版本号没变，通常说明你看到的还是旧缓存或旧部署。

### 以后改题目、改 UI、改结果文案，二维码要不要换？

如果正式域名不变，就不用换二维码。

二维码本质上对应的是网址，不是页面内容本身。

## 脚本命令

项目当前可用命令：

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run test
```

## 项目结构

```text
src/
  components/               UI 组件
  data/
    questions.ts           问卷题库
    constitutionContent.ts 九种体质科普内容
    constitutions.ts       体质元数据
  types/                   类型定义
  utils/
    scoring.ts             评分算法与阈值
    storage.ts             localStorage 读写
```

## 如何修改题库

编辑 [src/data/questions.ts](/Users/wangrong1/Desktop/tizhi_test_app/src/data/questions.ts)。

每道题结构示例：

```ts
{
  id: "q001",
  text: "你是否经常觉得疲乏、没力气？",
  type: "choice",
  constitution: "气虚质",
  reverse: false
}
```

说明：

- `constitution` 需使用九种体质名称之一。
- `reverse: true` 会触发逆向计分：`1 -> 5`、`2 -> 4`、`3 -> 3`、`4 -> 2`、`5 -> 1`。
- 当前内置的是示例题库，仅用于跑通产品功能。正式上线前，请替换为经过专业人员校对的正式问卷题库。

## 如何修改体质科普内容

编辑 [src/data/constitutionContent.ts](/Users/wangrong1/Desktop/tizhi_test_app/src/data/constitutionContent.ts)。

每种体质包含：

- `name`：体质名称
- `subtitle`：结果页短说明
- `summary`：结果页摘要
- `careFocus`：复制摘要时使用的简短调养重点
- `sections`：折叠面板内容

## 如何调整评分阈值

编辑 [src/utils/scoring.ts](/Users/wangrong1/Desktop/tizhi_test_app/src/utils/scoring.ts) 顶部的 `SCORE_RULES`：

```ts
export const SCORE_RULES = {
  balancedPrimaryMin: 60,
  balancedSecondaryMax: 30,
  secondaryMin: 30,
} as const
```

含义如下：

- `balancedPrimaryMin`：平和质判定最低分
- `balancedSecondaryMax`：判定平和质时，其他偏颇体质需要低于的分数
- `secondaryMin`：兼夹体质最低分

## 评分算法说明

- 原始分 = 某体质下所有题目分值累加
- 转化分 = `((原始分 - 条目数) / (条目数 * 4)) * 100`
- 主要体质：
  - 若平和质足够高，且其他偏颇体质较低，则显示平和质
  - 否则取最高的偏颇体质
- 兼夹体质：
  - 其他偏颇体质转化分达到阈值时显示

基础测试见 [src/utils/scoring.test.ts](/Users/wangrong1/Desktop/tizhi_test_app/src/utils/scoring.test.ts)。
