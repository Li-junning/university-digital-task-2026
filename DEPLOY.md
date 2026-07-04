# 部署指南

本文档介绍如何将此项目部署到公网，让任何设备都能访问。

---

## 前置准备

- [Node.js](https://nodejs.org/)（已安装）
- [Git](https://git-scm.com/)（已安装）
- [GitHub](https://github.com/) 账号
- [Vercel](https://vercel.com/) 账号（可用 GitHub 直接登录）

---

## 一、本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 浏览器打开 http://localhost:5173 查看效果
```

## 二、本地构建检查

部署前先确认项目能正常构建：

```bash
npm run build
```

如果无报错，说明构建成功，生成的文件在 `dist/` 目录下。

## 三、推送到 GitHub

### 3.1 初始化 Git 仓库

```bash
git init
git add .
git commit -m "初始化项目"
```

### 3.2 创建 GitHub 仓库

1. 打开 [GitHub](https://github.com/)，登录后点击右上角 **+** → **New repository**
2. 仓库名随意填写（如 `my-gis-site`），选择 **Public**（公开）
3. **不要**勾选 "Add a README file"（已有）
4. 点击 **Create repository**

### 3.3 推送代码

```bash
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main
```

## 四、Vercel 部署

### 4.1 登录 Vercel

1. 打开 [Vercel](https://vercel.com/) → 点击 **Continue with GitHub**
2. 授权 Vercel 访问你的 GitHub

### 4.2 导入项目

1. 在 Vercel 主页点击 **Add New...** → **Project**
2. 选择你刚刚推送的 GitHub 仓库
3. 无需修改任何默认配置（框架会自动识别为 Vite）
4. 点击 **Deploy**

### 4.3 获得公网地址

部署完成后，Vercel 会自动给你一个地址，格式为：

```
https://你的项目名.vercel.app
```

这个地址在任何电脑、手机上都能访问！

## 五、自定义域名（可选）

1. 在 Vercel 项目页面点击 **Settings** → **Domains**
2. 输入你购买的域名
3. 按提示在域名服务商处添加 DNS 记录
4. 等待生效即可

## 六、更新网站

每次修改代码后，只需三步：

```bash
git add .
git commit -m "描述你的改动"
git push
```

Vercel 会自动检测到推送，重新构建并部署。无需手动操作。

---

## 常见问题

**Q: 部署后页面刷新显示 404？**  
A: `vercel.json` 已配置 SPA 路由重写，刷新不会 404。

**Q: 如何查看部署日志？**  
A: 在 Vercel 项目面板点击 **Deployments**，点击任意一次部署即可查看构建日志。

**Q: 能否绑定中文域名？**  
A: 可以，但建议用 Punycode 转码后的域名。
