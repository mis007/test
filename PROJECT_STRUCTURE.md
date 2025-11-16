# 东里村AI导览系统 - 项目结构说明

## 项目概述

东里村AI导览系统采用Tauri + Rust + ANP + MCP + LanceDB架构，实现了一个完整的AI导览解决方案，特别针对乡村GPS信号不佳的环境进行了优化。

## 完整目录结构

```
dongli-guide/
├── README.md                    # 项目说明
├── package.json                 # 前端依赖配置
├── tsconfig.json                # TypeScript配置
├── tsconfig.node.json           # Node.js TypeScript配置
├── vite.config.ts              # Vite构建配置
├── tailwind.config.js          # Tailwind CSS配置
├── .env.example                # 环境变量示例
├── src/                        # 前端源码
│   ├── index.tsx               # 前端入口文件
│   ├── App.tsx                 # 应用根组件
│   ├── components/             # React组件
│   │   ├── Home.tsx            # 首页组件
│   │   ├── common/             # 公共组件
│   │   ├── agents/             # Agent组件
│   │   │   └── AgentA.tsx      # 前台交互Agent
│   │   ├── navigation/         # 导航相关组件
│   │   └── attractions/        # 景点相关组件
│   ├── services/               # 服务层
│   │   ├── anp/                # ANP客户端
│   │   │   └── ANPClient.ts    # ANP客户端实现
│   │   ├── api/                # API服务
│   │   └── storage/            # 存储服务
│   ├── utils/                  # 工具函数
│   ├── types/                  # TypeScript类型定义
│   │   └── index.ts            # 类型定义
│   └── styles/                 # 样式文件
│       └── globals.css         # 全局样式
├── src-tauri/                  # Tauri后端
│   ├── Cargo.toml              # Rust依赖配置
│   ├── tauri.conf.json         # Tauri配置
│   └── src/                    # Rust源码
│       ├── main.rs             # 应用入口
│       ├── agents/             # Agent实现
│       │   ├── mod.rs          # Agent模块
│       │   ├── agent_a.rs      # 前台交互逻辑
│       │   ├── agent_b.rs      # RAG核心逻辑
│       │   └── agent_c.rs      # 运营逻辑
│       ├── anp/                # ANP协议实现
│       │   ├── mod.rs          # ANP模块
│       │   ├── server.rs       # ANP服务端
│       │   ├── client.rs       # ANP客户端
│       │   └── message_bus.rs  # 消息总线
│       ├── mcp/                # MCP客户端
│       │   ├── mod.rs          # MCP模块
│       │   ├── lancedb.rs      # LanceDB MCP
│       │   ├── redis.rs        # Redis MCP
│       │   ├── prisma.rs       # Prisma MCP
│       │   └── edgeone.rs      # EdgeOne MCP
│       ├── commands/           # Tauri命令
│       │   ├── mod.rs          # 命令模块
│       │   ├── rag.rs          # RAG相关命令
│       │   ├── navigation.rs   # 导航命令
│       │   └── vision.rs       # 视觉识别命令
│       ├── models/             # 数据模型
│       │   ├── mod.rs          # 模型模块
│       │   ├── memory.rs       # 记忆向量模型
│       │   └── poi.rs          # POI数据模型
│       ├── services/           # 服务层
│       │   ├── mod.rs          # 服务模块
│       │   ├── embedding.rs    # 向量化服务
│       │   ├── llm.rs          # LLM服务
│       │   └── tts.rs          # TTS服务
│       └── utils/              # 工具函数
│           ├── mod.rs          # 工具模块
│           └── config.rs       # 配置管理
├── resources/                  # 资源文件
│   ├── pois/                   # POI数据文件
│   │   ├── red_tour/           # 红色路线POI
│   │   └── green_tour/         # 绿色路线POI
│   ├── knowledge/              # 知识库文件
│   │   └── history.txt         # 历史知识库
│   └── images/                 # 图片资源
├── public/                     # 静态资源
├── docs/                       # 文档
├── scripts/                    # 脚本文件
│   └── init_rag.js             # RAG初始化脚本
└── .gitignore                  # Git忽略配置
```

## 核心技术栈

### 前端技术栈
- **React 18+**: 构建用户界面的核心库
- **TypeScript**: 提供类型安全和开发体验
- **TailwindCSS**: 实用工具优先的CSS框架
- **Wouter**: 轻量级React路由库
- **Swiper**: 触摸滑动组件库
- **ECharts**: 数据可视化图表库

### 后端技术栈
- **Rust语言**: 提供内存安全、高性能和并发能力
- **Tauri**: 跨平台桌面应用开发框架
- **Axum**: 异步Web应用框架
- **LanceDB**: 本地向量数据库
- **SQLite**: 轻量级嵌入式关系数据库
- **Redis**: 内存缓存系统

### AI服务
- **SiliconFlow API**: 统一AI服务提供商
- **智谱AI API**: 备用AI服务提供商

### 通信协议
- **ANP (Agent Network Protocol)**: Agent间通信协议
- **MCP (Model Context Protocol)**: 模型上下文协议

## 核心功能模块

### 1. 用户界面模块
- 路线选择：红色革命路线和自然生态路线
- 景点详情：展示景点信息、图片、音频讲解
- AI交互：语音问答、拍照识别、智能推荐

### 2. Agent系统
- **Agent A**: 前台客服智能体，处理用户交互
- **Agent B**: RAG向量智能体，处理知识检索
- **Agent C**: 运营智能体，数据聚合与同步

### 3. 导航定位模块
- GPS坐标处理
- 地标导航参考
- 离线地图支持

### 4. AI服务模块
- 语音识别与合成
- 图像识别处理
- 自然语言处理
- 智能推荐算法

### 5. 数据统计模块
- 实时数据收集
- 统计分析计算
- 报表生成
- 热力图数据处理

## 数据存储设计

### SQLite数据库表结构
- **users**: 用户信息表
- **pois**: 景点信息表
- **content_uploads**: 内容上传表
- **visitor_records**: 访客记录表
- **group_orders**: 团体订单表
- **system_configs**: 系统配置表

### LanceDB向量数据库
- 存储景点知识的向量表示
- 支持RAG检索功能
- 本地化部署适应乡村弱网环境

## 部署与运维

### 环境要求
- **服务器**: 4核CPU + 8GB内存 + 100GB存储
- **操作系统**: Linux/Windows/macOS
- **运行时**: Tauri运行环境

### 部署流程
1. 安装依赖：`npm install`
2. 配置环境变量：设置API密钥
3. 初始化RAG：`npm run init:rag`
4. 启动开发：`npm run tauri dev`
5. 构建生产：`npm run tauri build`