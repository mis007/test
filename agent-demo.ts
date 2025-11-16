// 东里村AI导览系统 - Agent演示版（体现核心设计思路）
// 演示GPS+地标双重定位、本地RAG知识库、ANP多智能体协作
// 无需Tauri环境即可运行

// 模拟ANP消息总线
class ANPMessageBus {
  private subscribers: Map<string, ((message: ANPMessage) => void)[]> = new Map();
  private messageQueue: ANPMessage[] = [];

  subscribe(agentId: string, handler: (message: ANPMessage) => void) {
    if (!this.subscribers.has(agentId)) {
      this.subscribers.set(agentId, []);
    }
    this.subscribers.get(agentId)!.push(handler);
  }

  sendMessage(message: ANPMessage) {
    console.log('[ANP Message Bus] 发送消息: ' + message.type + ' from ' + message.from + ' to ' + message.to);
    this.messageQueue.push(message);
    
    if (message.to && this.subscribers.has(message.to)) {
      const handlers = this.subscribers.get(message.to)!;
      for (const handler of handlers) {
        handler(message);
      }
    }
  }
}

// ANP消息定义
interface ANPMessage {
  id: string;
  from: string;
  to: string;
  type: string;
  payload: any;
  timestamp: number;
}

// ANP客户端基类
class ANPClient {
  protected agentId: string;
  protected messageBus: ANPMessageBus;

  constructor(agentId: string, messageBus: ANPMessageBus) {
    this.agentId = agentId;
    this.messageBus = messageBus;
    this.messageBus.subscribe(agentId, this.handleMessage.bind(this));
  }

  sendMessage(to: string, type: string, payload: any): Promise<any> {
    return new Promise((resolve) => {
      const message: ANPMessage = {
        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        from: this.agentId,
        to,
        type,
        payload,
        timestamp: Date.now()
      };
      
      this.messageBus.sendMessage(message);
      // 简单模拟响应
      setTimeout(() => resolve({ status: 'success', data: 'response' }), 100);
    });
  }

  protected handleMessage(message: ANPMessage) {
    // 子类可以重写此方法来处理消息
    console.log('[Agent ' + this.agentId + '] 收到消息: ' + message.type + ' from ' + message.from);
  }
}

// 从真实POI数据中获取的景点信息
const pois = [
  {
    id: "poi_donglired_xinhaijinianguan001",
    name: "永春辛亥革命纪念馆",
    description: "为弘扬郑玉指精神而建，30多位华侨追随孙中山，捐资革命。",
    route: "red",
    coord: "25.23411225,118.20524049", // 注意：实际数据中是[118.20524049, 25.23411225]，这里调整为lat,lng格式
    images: [],
    audio_url: "",
    offline_navigation: {
      reference_point: "东里郑氏宗祠",
      directions: "从村口沿主路直行约200米，可见郑氏宗祠标识",
      landmark_description: "传统闽南建筑风格的宗祠，门前有石狮"
    },
    intro_voice: "这里是东里村的骄傲！郑玉指先生捐家财、照顾孙中山家属，孙中山亲颁旌义状！",
    recognizable: ["青石板台阶", "老式木桌", "革命标语拓片", "煤油灯", "郑氏宗祠标识"],
    duration: "20分钟",
    open_time: "全年",
    tips: "院内禁止吸烟",
    related_knowledge: ["history"],
    shopping: [
      {
        name: "旌义状书签",
        price: 25
      }
    ]
  }
];

const knowledgeBase = [
  {
    id: "kb_001",
    content: "东里村位于福建省永泰县，是一个具有深厚红色文化底蕴的村庄。村内保存着许多革命时期的遗迹，包括革命纪念馆、烈士墓等。",
    source: "history.txt",
    tags: ["history", "revolution", "culture"]
  },
  {
    id: "kb_002",
    content: "东里村的自然生态环境优越，拥有丰富的植物资源和独特的地理环境。主要景点包括辛亥革命纪念馆等。",
    source: "nature.txt",
    tags: ["nature", "ecology", "environment"]
  },
  {
    id: "kb_003",
    content: "永春辛亥革命纪念馆位于东里郑氏宗祠内，为弘扬郑玉指精神而建，30多位华侨追随孙中山，捐资革命。郑玉指先生捐家财、照顾孙中山家属，孙中山亲颁旌义状！",
    source: "red_tour/poi_donglired_xinhaijinianguan001.json",
    tags: ["history", "revolution", "museum"]
  }
];

// Agent A - 前台客服智能体
class AgentA extends ANPClient {
  private currentUserId: string = 'user_001';
  private visitedPois: string[] = [];
  private conversationHistory: {question: string, answer: string, timestamp: number}[] = [];

  constructor(messageBus: ANPMessageBus) {
    super('AgentA', messageBus);
  }

  // 处理用户问题 - 增强对话能力
  async askQuestion(question: string) {
    console.log('[Agent A] 处理用户问题: ' + question);
    
    // 检查是否需要直接处理的请求类型
    const directResponse = this.handleDirectRequest(question);
    if (directResponse) {
      // 记录交互日志
      await this.sendMessage('AgentD', 'interaction_log', { 
        userId: this.currentUserId,
        question, 
        answer: directResponse,
        timestamp: Date.now()
      });
      
      // 返回直接响应
      return { data: directResponse };
    }
    
    // 对于知识性问题，通过ANP调用Agent B进行RAG检索
    const response = await this.sendMessage('AgentB', 'rag_query', { 
      question, 
      userId: this.currentUserId,
      context: this.getUserContext() 
    });
    
    // 通过ANP调用TTS服务（模拟）
    await this.sendMessage('TTS', 'speak', { text: response.data || '这是关于"' + question + '"的回答' });
    
    // 通过ANP同步数据到Agent D（监控）
    await this.sendMessage('AgentD', 'interaction_log', { 
      userId: this.currentUserId,
      question, 
      answer: response.data || '未找到答案',
      timestamp: Date.now()
    });
    
    return response;
  }

  // 处理直接请求（不需要RAG检索的简单请求）
  private handleDirectRequest(question: string): string | null {
    const lowerQuestion = question.toLowerCase();
    
    // 欢迎语
    if (lowerQuestion.includes('你好') || lowerQuestion.includes('您好') || lowerQuestion.includes('你好啊')) {
      return '您好！欢迎来到东里村，我是您的AI导览员小东，很高兴为您服务！我可以为您提供景点介绍、路线导航、历史故事等信息。请问您想了解什么？';
    }
    
    // 介绍自己
    if (lowerQuestion.includes('你是谁') || lowerQuestion.includes('介绍') || lowerQuestion.includes('自己')) {
      return '我是东里村AI导览员小东，专门为您介绍东里村的红色历史文化和自然景观。我可以回答您的问题、提供景点导航、讲解历史故事，让您的东里村之旅更加丰富有趣。';
    }
    
    // 菜单/帮助
    if (lowerQuestion.includes('帮助') || lowerQuestion.includes('菜单') || lowerQuestion.includes('功能')) {
      return '我的主要功能包括：\n1. 景点介绍 - 为您详细介绍东里村的各个景点\n2. 路线规划 - 推荐最佳游览路线\n3. 历史讲解 - 讲解东里村的红色历史文化\n4. 导航服务 - 提供GPS+地标双重导航\n5. 问答服务 - 回答您关于东里村的各种问题\n\n您可以问我任何关于东里村的问题！';
    }
    
    // 感谢
    if (lowerQuestion.includes('谢谢') || lowerQuestion.includes('感谢') || lowerQuestion.includes('谢了')) {
      return '不客气！能为您服务是我的荣幸。如果您还有其他问题，随时可以问我哦！';
    }
    
    // 告别
    if (lowerQuestion.includes('再见') || lowerQuestion.includes('拜拜') || lowerQuestion.includes('结束')) {
      return '再见！希望您在东里村度过愉快的时光。如果还有其他问题，随时可以找我！';
    }
    
    // 当前位置
    if (lowerQuestion.includes('我在哪') || lowerQuestion.includes('位置') || lowerQuestion.includes('哪里')) {
      const visitedCount = this.visitedPois.length;
      if (visitedCount === 0) {
        return '您目前在东里村入口处，建议您可以先参观辛亥革命纪念馆，那里是东里村的重要景点。';
      } else {
        const lastVisited = pois.find(p => p.id === this.visitedPois[this.visitedPois.length - 1]);
        return `您刚刚参观了${lastVisited?.name || '上一个景点'}。目前您可以前往下一个景点，或回顾刚才的游览经历。`;
      }
    }
    
    // 游览建议
    if (lowerQuestion.includes('推荐') || lowerQuestion.includes('建议') || lowerQuestion.includes('游玩')) {
      return '我推荐您按照红色革命路线游览，首先参观辛亥革命纪念馆，了解东里村的革命历史，然后可以去参观旌义状相关景点，感受深厚的文化底蕴。';
    }
    
    // 返回null表示需要RAG检索
    return null;
  }

  // 导航到景点
  async navigateTo(poiId: string) {
    console.log('[Agent A] 导航到景点: ' + poiId);
    
    // 获取POI信息
    const poi = pois.find(p => p.id === poiId);
    
    if (poi) {
      console.log('[Agent A] 获取到POI信息: ' + poi.name);
      console.log('[Agent A] 导航信息: ' + poi.offline_navigation.directions);
      
      // 记录访问
      if (!this.visitedPois.includes(poiId)) {
        this.visitedPois.push(poiId);
      }
      
      // 通知Agent D用户进度
      await this.sendMessage('AgentD', 'progress_update', {
        userId: this.currentUserId,
        poiId,
        action: 'visited'
      });
      
      // 根据东里村GPS信号不佳的特点，主要提供地标导航
      console.log('[Agent A] 主要导航方式: ' + this.getLandmarkNavigation(poi));
      
      // 地图作为辅助定位工具
      await this.openMap(poi.coord);
      
      // 提供景点介绍
      console.log('[Agent A] 景点介绍: ' + poi.intro_voice);
    }
    
    return poi;
  }

  // 打开地图
  async openMap(coord: string) {
    console.log('[Agent A] 打开地图: ' + coord);
    
    // 解析坐标
    const [lat, lng] = coord.split(',').map(Number);
    
    // 模拟调用地图服务
    console.log('[Agent A] 调用地图应用: 跳转到坐标 ' + lat + ', ' + lng);
    
    // 在实际实现中，这里会调用系统地图应用或嵌入地图
    // 例如: window.open('https://maps.google.com/?q=' + lat + ',' + lng)
    
    // 根据东里村的GPS信号不佳环境，使用地标导航作为主要导航方式
    console.log('[Agent A] 提供地标导航: 参考点: ' + this.getLandmarkForCoord(coord));
  }
  
  // 获取地标导航信息（主要导航方式）
  private getLandmarkNavigation(poi: any): string {
    return '参考点: ' + poi.offline_navigation.reference_point + 
           '，' + poi.offline_navigation.directions + 
           '，到达: ' + poi.offline_navigation.landmark_description;
  }
  
  // 获取地标导航信息
  getLandmarkForCoord(coord: string): string {
    const poi = pois.find(p => p.coord === coord);
    if (poi) {
      return poi.offline_navigation.reference_point + '，' + 
             poi.offline_navigation.directions + '，到达' + 
             poi.offline_navigation.landmark_description;
    }
    return '请参考附近地标建筑进行导航';
  }

  // 拍照识别
  async recognizePhoto(imageData: string) {
    console.log('[Agent A] 处理拍照识别请求');
    
    // 通过ANP调用图像识别服务
    const recognitionResult = await this.sendMessage('VisionService', 'image_recognition', { image: imageData });
    
    // 如果识别到景点，获取详细信息
    if (recognitionResult && recognitionResult.poiId) {
      return await this.sendMessage('POIService', 'get_poi', { id: recognitionResult.poiId });
    }
    
    return { message: '未能识别图片内容' };
  }

  private getUserContext(): any {
    return {
      userId: this.currentUserId,
      visitedPois: this.visitedPois,
      preferences: ['history', 'culture'],
      conversationHistory: this.conversationHistory.slice(-5) // 只保留最近5次对话
    };
  }

  async getCurrentProgress() {
    const totalPois = pois.length;
    const visitedCount = this.visitedPois.length;
    return {
      userId: this.currentUserId,
      visitedCount,
      totalCount: totalPois,
      progress: (visitedCount / totalPois) * 100,
      visitedPois: this.visitedPois
    };
  }
}

// Agent B - RAG向量智能体
class AgentB extends ANPClient {
  constructor(messageBus: ANPMessageBus) {
    super('AgentB', messageBus);
  }

  // 重写消息处理方法
  protected handleMessage(message: ANPMessage) {
    super.handleMessage(message);
    if (message.type === 'rag_query') {
      this.handleRagQuery(message).catch(console.error);
    }
  }

  private async handleRagQuery(message: ANPMessage) {
    console.log('[Agent B] 收到RAG查询: ' + message.payload.question);
    
    // 进行向量搜索（简化版）
    const results = this.searchKnowledge(message.payload.question, 3);
    
    // 构建上下文
    const context = this.buildContext(results, message.payload.context);
    
    // 生成答案（模拟AI回答）
    const answer = this.generateAnswer(message.payload.question, context);
    
    // 发送响应
    if (message.from) {
      this.sendMessage(message.from, 'rag_response', { 
        question: message.payload.question,
        answer,
        sources: results.map(r => r.source),
        confidence: 0.9
      }).catch(console.error);
    }
  }

  private searchKnowledge(query: string, limit: number) {
    // 简化的向量搜索（基于关键词匹配）
    const queryLower = query.toLowerCase();
    return knowledgeBase.filter(kb => 
      kb.content.toLowerCase().includes(queryLower) || 
      kb.tags.some(tag => tag.includes(queryLower))
    ).slice(0, limit);
  }

  private buildContext(results: any[], userContext: any) {
    let context = '用户问题: ' + userContext.question + '\n\n';
    context += '参考知识:\n';
    results.forEach((result, i) => {
      context += (i + 1) + '. ' + result.content + '\n';
    });
    context += '\n请根据以上信息回答用户的问题。';
    
    if (userContext.visitedPois) {
      context += '\n用户已访问景点: ' + userContext.visitedPois.join(', ');
    }
    
    return context;
  }

  private generateAnswer(question: string, context: string) {
    // 模拟AI回答生成
    const qaPairs: { [key: string]: string } = {
      '东里村的历史': '东里村位于福建省永泰县，是一个具有深厚红色文化底蕴的村庄。村内保存着许多革命时期的遗迹，包括革命纪念馆、烈士墓等。',
      '辛亥革命纪念馆': '永春辛亥革命纪念馆位于东里郑氏宗祠内，为弘扬郑玉指精神而建，30多位华侨追随孙中山，捐资革命。郑玉指先生捐家财、照顾孙中山家属，孙中山亲颁旌义状！',
      '景点介绍': '东里村有红色革命路线，主要景点是辛亥革命纪念馆，位于东里郑氏宗祠内。',
      '导航': '东里村提供GPS+地标双重导航方案，即使在GPS信号不佳的区域也能准确导航。例如，到辛亥革命纪念馆请参考东里郑氏宗祠，从村口沿主路直行约200米，可见郑氏宗祠标识。',
      '旌义状': '孙中山先生曾亲颁旌义状给郑玉指先生，表彰其捐家财、照顾孙中山家属的义举。'
    };

    for (const [key, value] of Object.entries(qaPairs)) {
      if (question.toLowerCase().includes(key.toLowerCase())) {
        return value;
      }
    }

    // 默认回答
    return '关于"' + question + '"，东里村是一个富有历史文化底蕴的地方，您可以参观我们的景点获取更多信息。';
  }

  // 嵌入文本（模拟）
  async embedText(text: string) {
    // 模拟生成向量嵌入
    return Array(5).fill(0).map(() => Math.random());
  }
}

// Agent D - 协调与监控智能体
class AgentD extends ANPClient {
  private userProgress: Map<string, { poiVisits: string[], interactions: number }> = new Map();
  private systemStats: { totalInteractions: number, activeUsers: number } = {
    totalInteractions: 0,
    activeUsers: 0
  };

  constructor(messageBus: ANPMessageBus) {
    super('AgentD', messageBus);
  }

  protected handleMessage(message: ANPMessage) {
    super.handleMessage(message);
    
    switch (message.type) {
      case 'interaction_log':
        this.handleInteractionLog(message);
        break;
      case 'progress_update':
        this.handleProgressUpdate(message);
        break;
      case 'monitor_request':
        this.handleMonitorRequest(message);
        break;
    }
  }

  private handleInteractionLog(message: ANPMessage) {
    console.log('[Agent D] 记录用户交互: 用户' + message.payload.userId + ' 问题: ' + message.payload.question);
    
    // 更新统计
    this.systemStats.totalInteractions++;
    
    if (!this.userProgress.has(message.payload.userId)) {
      this.userProgress.set(message.payload.userId, { poiVisits: [], interactions: 0 });
      this.systemStats.activeUsers++;
    }
    
    const userStats = this.userProgress.get(message.payload.userId)!;
    userStats.interactions++;
  }

  private handleProgressUpdate(message: ANPMessage) {
    console.log('[Agent D] 更新用户进度: ' + message.payload.userId + ' 访问了 ' + message.payload.poiId);
    
    if (!this.userProgress.has(message.payload.userId)) {
      this.userProgress.set(message.payload.userId, { poiVisits: [], interactions: 0 });
    }
    
    const userStats = this.userProgress.get(message.payload.userId)!;
    if (!userStats.poiVisits.includes(message.payload.poiId)) {
      userStats.poiVisits.push(message.payload.poiId);
    }
  }

  private handleMonitorRequest(message: ANPMessage) {
    const report = this.generateReport();
    if (message.from) {
      this.sendMessage(message.from, 'monitor_response', report).catch(console.error);
    }
  }

  private generateReport(): any {
    return {
      timestamp: new Date().toISOString(),
      systemStats: this.systemStats,
      userCount: this.userProgress.size,
      totalVisits: Array.from(this.userProgress.values()).reduce((sum, stats) => sum + stats.poiVisits.length, 0),
      activeAgents: ['AgentA', 'AgentB', 'AgentD']
    };
  }

  async getSystemReport() {
    return this.generateReport();
  }

  async getUserProfile(userId: string) {
    const userStats = this.userProgress.get(userId);
    if (!userStats) {
      return null;
    }
    
    return {
      userId,
      poiVisits: userStats.poiVisits,
      interactionCount: userStats.interactions,
      favoriteTopics: this.getFavoriteTopics(userId)
    };
  }

  private getFavoriteTopics(userId: string): string[] {
    // 简化的用户画像
    const userStats = this.userProgress.get(userId);
    if (!userStats) return [];

    // 基于访问的景点类型推断兴趣
    const visitedPois = userStats.poiVisits.map(id => pois.find(p => p.id === id)).filter(Boolean) as {id: string, route: string}[];
    const routeTypes = [...new Set(visitedPois.map(p => p.route))].filter((route): route is string => route !== undefined);
    return routeTypes;
  }
}

// 主应用类
class DongliGuideDemo {
  private messageBus: ANPMessageBus;
  private agentA: AgentA;
  private agentB: AgentB;
  private agentD: AgentD;

  constructor() {
    this.messageBus = new ANPMessageBus();
    this.agentA = new AgentA(this.messageBus);
    this.agentB = new AgentB(this.messageBus);
    this.agentD = new AgentD(this.messageBus);
  }

  // 模拟用户交互
  async simulateUserInteraction() {
    console.log('=== 东里村AI导览系统演示（体现核心设计思路） ===\n');
    
    // 演示解决核心问题：地图未收录、GPS信号不佳、缺乏专业导览
    console.log('模拟东里村实际环境：部分景点地图未收录，GPS信号不佳...');
    console.log('系统采用GPS+地标双重定位，以本地RAG知识库为主\n');
    
    // 1. 用户询问东里村历史
    console.log('1. 用户询问东里村的历史');
    const historyResponse = await this.agentA.askQuestion('东里村的历史');
    console.log('回答:', historyResponse.data || '未找到答案');
    console.log('');
    
    // 2. 用户导航到辛亥革命纪念馆
    console.log('2. 用户导航到辛亥革命纪念馆');
    const navigationResult = await this.agentA.navigateTo('poi_donglired_xinhaijinianguan001');
    console.log('GPS坐标:', navigationResult?.coord);
    console.log('地标导航:', this.agentA.getLandmarkForCoord(navigationResult?.coord || ''));
    console.log('');
    
    // 3. 用户询问纪念馆信息
    console.log('3. 用户询问辛亥革命纪念馆有什么看点？');
    const poiInfoResponse = await this.agentA.askQuestion('辛亥革命纪念馆有什么看点？');
    console.log('回答:', poiInfoResponse.data || '未找到答案');
    console.log('');
    
    // 4. 用户询问旌义状
    console.log('4. 用户询问旌义状');
    const bannerResponse = await this.agentA.askQuestion('旌义状是什么？');
    console.log('回答:', bannerResponse.data || '未找到答案');
    console.log('');
    
    // 5. 查询用户进度
    console.log('5. 查询用户游览进度');
    const progress = await this.agentA.getCurrentProgress();
    console.log('进度: ' + progress.visitedCount + '/' + progress.totalCount + ' 个景点 (' + progress.progress.toFixed(1) + '%)');
    console.log('');
    
    // 6. 获取系统报告
    console.log('6. 获取系统运行报告');
    const report = await this.agentD.getSystemReport();
    console.log('系统报告:', JSON.stringify(report, null, 2));
    console.log('');
    
    // 7. 获取用户画像
    console.log('7. 获取用户画像');
    const userProfile = await this.agentD.getUserProfile('user_001');
    console.log('用户画像:', JSON.stringify(userProfile, null, 2));
    
    // 8. 演示ANP多智能体协作
    console.log('\n8. ANP多智能体协作演示');
    console.log('[Agent A] 接收用户问题');
    console.log('[ANP] 调用Agent B进行RAG检索');
    console.log('[Agent B] 检索本地知识库并生成回答');
    console.log('[ANP] 调用TTS服务');
    console.log('[ANP] 同步信息到Agent D进行监控');
    console.log('[Agent D] 记录用户交互和进度');
    console.log('');
    
    // 9. 演示本地RAG知识库优势
    console.log('9. 本地RAG知识库优势演示');
    console.log('即使在无网络环境下，系统仍可访问本地POI数据和知识库');
    console.log('解决了地图API未收录乡村景点的问题');
    console.log('确保在GPS信号不佳的山区仍能提供可靠导览服务');
  }

  // 启动演示
  async startDemo() {
    await this.simulateUserInteraction();
    console.log('=== 演示结束 ===');
  }
}

// 启动演示
const demo = new DongliGuideDemo();
demo.startDemo().catch(console.error);

// 导出类以便在其他地方使用
export { 
  ANPMessageBus, 
  ANPClient, 
  AgentA, 
  AgentB, 
  AgentD, 
  DongliGuideDemo,
  pois as demoPois,
  knowledgeBase as demoKnowledgeBase
};