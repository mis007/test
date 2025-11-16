import React, { useState } from 'react';
import { ANPClient } from '../services/anp/ANPClient';

export class AgentA {
  private anpClient: ANPClient;
  
  constructor() {
    this.anpClient = new ANPClient('agent_a');
  }

  async ask(q: string) {
    // 通过ANP调用Agent B进行RAG检索
    const response = await this.anpClient.sendMessage({
      to: 'agent_b',
      action: 'rag_query',
      payload: { 
        question: q,
        context: this.getUserContext() 
      }
    });
    
    // 通过ANP调用TTS服务
    await this.anpClient.sendMessage({
      to: 'tts_service',
      action: 'speak',
      payload: { text: response.answer }
    });
    
    // 通过ANP同步数据到运营端
    await this.anpClient.sendMessage({
      to: 'agent_c',
      action: 'log_interaction',
      payload: { 
        userId: this.getUserId(),
        question: q,
        answer: response.answer,
        timestamp: Date.now()
      }
    });
    
    return response;
  }

  async navigateTo(poiId: string) {
    // 通过ANP获取POI信息
    const poi = await this.anpClient.sendMessage({
      to: 'poi_service',
      action: 'get_poi',
      payload: { id: poiId }
    });
    
    // 通过ANP调用地图导航
    await this.anpClient.sendMessage({
      to: 'navigation_service',
      action: 'navigate',
      payload: { 
        lat: poi.gps[1], 
        lng: poi.gps[0],
        poiName: poi.name 
      }
    });
  }
  
  private getUserContext(): any {
    // 获取用户上下文信息
    return {};
  }
  
  private getUserId(): string {
    // 获取用户ID
    return 'user_001';
  }
}