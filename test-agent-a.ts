// Agent A 对话能力测试脚本
import { ANPMessageBus, AgentA, AgentB, AgentD } from './agent-demo';

async function testAgentAConversation() {
  console.log('=== Agent A 对话能力测试 ===\n');
  
  // 创建消息总线和Agent实例
  const messageBus = new ANPMessageBus();
  const agentA = new AgentA(messageBus);
  const agentB = new AgentB(messageBus);
  const agentD = new AgentD(messageBus);
  
  // 测试用例
  const testCases = [
    '你好',
    '你是谁',
    '你能做什么',
    '东里村的历史',
    '怎么去纪念馆',
    '我在哪里',
    '推荐一下游玩路线',
    '谢谢',
    '再见'
  ];
  
  // 执行测试
  for (let i = 0; i < testCases.length; i++) {
    const question = testCases[i];
    console.log(`${i + 1}. 用户: ${question}`);
    
    try {
      const response = await agentA.askQuestion(question);
      console.log(`   Agent A: ${response.data || '未找到答案'}\n`);
    } catch (error) {
      console.log(`   错误: ${(error as Error).message}\n`);
    }
  }
  
  console.log('=== 测试结束 ===');
}

// 运行测试
testAgentAConversation().catch(console.error);