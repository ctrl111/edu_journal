# 如何启动客户端

## 重要提示

⚠️ **不要直接使用 `node` 命令运行 `.jsx` 文件！**

Node.js 不支持 JSX 语法，必须使用 Vite 开发服务器。

## 正确的启动步骤

### 1. 进入客户端目录

```bash
cd client
```

### 2. 安装依赖（如果还没安装）

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

或者：

```bash
npm start
```

## 启动后

- 开发服务器会在 `http://localhost:3000` 启动
- 浏览器会自动打开（或手动访问）
- 支持热重载，修改代码后自动刷新

## 常见问题

### 问题：`ERR_UNKNOWN_FILE_EXTENSION`

**原因**：直接使用 `node` 命令运行了 `.jsx` 文件

**解决**：使用 `npm run dev` 而不是 `node src/App.jsx`

### 问题：依赖未安装

**解决**：先运行 `npm install`

### 问题：端口被占用

**解决**：修改 `vite.config.js` 中的 `port` 配置

