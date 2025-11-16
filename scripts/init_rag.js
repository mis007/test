#!/usr/bin/env node

/**
 * RAG知识库初始化脚本
 * 用于将POI数据和知识库文件转换为向量并存储到LanceDB中
 */

const fs = require('fs');
const path = require('path');

async function initRagKnowledge() {
  console.log('开始初始化RAG知识库...');
  
  // 1. 读取POI数据
  const poisDir = path.join(__dirname, '../resources/pois');
  const poiFiles = fs.readdirSync(poisDir);
  
  for (const file of poiFiles) {
    if (file.endsWith('.json')) {
      const poiData = JSON.parse(fs.readFileSync(path.join(poisDir, file), 'utf8'));
      console.log(`处理POI数据: ${poiData.name}`);
      
      // 2. 构建查询文本
      const queryText = `介绍${poiData.name}。描述：${poiData.desc}。语音介绍：${poiData.intro_voice}`;
      
      // 3. 调用向量化API（此处为示例）
      // const vector = await embedText(queryText);
      
      // 4. 存储到向量数据库
      // await storeVector(poiData.id, vector, queryText);
    }
  }
  
  console.log('RAG知识库初始化完成');
}

// 执行初始化
initRagKnowledge().catch(console.error);