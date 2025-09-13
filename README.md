# CORS Proxy Simple

一个简单的CORS代理服务，用于解决前端开发中的跨域访问问题。

## 功能特点

- 🌐 解决跨域访问问题
- 🚀 基于Vercel的无服务器函数
- 📦 轻量级，易于部署
- 🔧 支持GET、POST和OPTIONS请求

## 部署

本项目使用Vercel进行部署。

### 本地开发

1. 克隆项目
```bash
git clone <repository-url>
cd cors-proxy-simple
```

2. 安装依赖
```bash
npm install
```

3. 启动开发服务器
```bash
npm start
```

### 部署到Vercel

1. 连接GitHub仓库到Vercel
2. 自动部署完成

## 使用方法

### API端点

```
GET /api/proxy?url=<目标URL>
```

### 参数

- `url` (必需): 需要代理访问的目标URL

### 示例

```javascript
// 使用fetch访问代理
fetch('/api/proxy?url=https://api.example.com/data')
  .then(response => response.text())
  .then(data => console.log(data));
```

```bash
# 使用curl测试
curl "https://your-vercel-domain.vercel.app/api/proxy?url=https://api.example.com/data"
```

## 工作原理

1. 接收客户端请求，从查询参数中获取目标URL
2. 服务端发起对目标URL的请求
3. 为响应添加必要的CORS头信息：
   - `Access-Control-Allow-Origin: *`
   - `Access-Control-Allow-Methods: GET,POST,OPTIONS`
   - `Access-Control-Allow-Headers: *`
4. 返回代理后的响应给客户端

## 注意事项

- ⚠️ 本代理允许访问任何URL，生产环境中建议添加白名单机制
- ⚠️ 当前配置允许所有源访问(`*`)，请根据实际需求调整CORS策略
- 📝 建议添加请求日志和错误处理机制

## 项目结构

```
cors-proxy-simple/
├── api/
│   └── proxy.js          # Vercel无服务器函数
├── package.json          # 项目配置
└── README.md            # 项目文档
```

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request！
