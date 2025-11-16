# 东里村AI导览系统

## 项目概述

东里村AI导览系统是一个基于Tauri + Rust + ANP + MCP架构的智能导览解决方案，专为解决乡村景区GPS信号不佳、缺乏专业导览人员等问题而设计。

## 技术架构

### 核心技术栈
- **前端**: React + TypeScript + TailwindCSS
- **后端**: Rust + Tauri + Axum
- **数据库**: SQLite + Redis + LanceDB
- **AI服务**: SiliconFlow API + 智谱AI API
- **通信协议**: ANP (Agent Network Protocol) + MCP (Model Context Protocol)

### 目录结构
```
dongli-guide/
├── src/                          # 前端源码
├── src-tauri/                    # Tauri后端
├── resources/                    # 资源文件
├── public/                       # 静态资源
├── docs/                         # 文档
└── README.md                    # 项目说明
```