import React, { useState, useEffect } from 'react';
import { AgentA, AgentB, AgentD, ANPMessageBus } from './agent-demo';

// 创建全局实例
const messageBus = new ANPMessageBus();
const agentA = new AgentA(messageBus);
const agentB = new AgentB(messageBus);
const agentD = new AgentD(messageBus);

const AgentDemoApp: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [poiId, setPoiId] = useState('red_001');
  const [navigationInfo, setNavigationInfo] = useState<any>(null);
  const [progress, setProgress] = useState<any>(null);
  const [systemReport, setSystemReport] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [logs, setLogs] = useState<string[]>([]);

  // 模拟日志输出
  useEffect(() => {
    const originalLog = console.log;
    console.log = (...args) => {
      originalLog(...args);
      setLogs(prev => [...prev, args.join(' ')].slice(-10)); // 只保留最后10条日志
    };

    return () => {
      console.log = originalLog;
    };
  }, []);

  const handleAskQuestion = async () => {
    if (!question.trim()) return;
    
    try {
      const response = await agentA.askQuestion(question);
      setAnswer(response.data || '未找到答案');
    } catch (error) {
      setAnswer('处理问题时出错: ' + (error as Error).message);
    }
  };

  const handleNavigate = async () => {
    try {
      const poi = await agentA.navigateTo(poiId);
      setNavigationInfo(poi?.offline_navigation || null);
    } catch (error) {
      setNavigationInfo({ error: '导航时出错: ' + (error as Error).message });
    }
  };

  const handleGetProgress = async () => {
    try {
      const prog = await agentA.getCurrentProgress();
      setProgress(prog);
    } catch (error) {
      setProgress({ error: '获取进度时出错: ' + (error as Error).message });
    }
  };

  const handleGetReport = async () => {
    try {
      const report = await agentD.getSystemReport();
      setSystemReport(report);
    } catch (error) {
      setSystemReport({ error: '获取报告时出错: ' + (error as Error).message });
    }
  };

  const handleGetProfile = async () => {
    try {
      const profile = await agentD.getUserProfile('user_001');
      setUserProfile(profile);
    } catch (error) {
      setUserProfile({ error: '获取用户画像时出错: ' + (error as Error).message });
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">东里村AI导览系统 - Agent演示</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* 问答模块 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">智能问答</h2>
          <div className="flex mb-4">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="请输入您的问题..."
              className="flex-1 border border-gray-300 rounded-l px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAskQuestion}
              className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 transition-colors"
            >
              提问
            </button>
          </div>
          {answer && (
            <div className="bg-blue-50 p-4 rounded border border-blue-200">
              <p className="text-blue-800">{answer}</p>
            </div>
          )}
        </div>

        {/* 导航模块 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">景点导航</h2>
          <div className="flex mb-4">
            <select
              value={poiId}
              onChange={(e) => setPoiId(e.target.value)}
              className="flex-1 border border-gray-300 rounded-l px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="red_001">革命纪念馆</option>
              <option value="green_001">生态茶园</option>
            </select>
            <button
              onClick={handleNavigate}
              className="bg-green-500 text-white px-4 py-2 rounded-r hover:bg-green-600 transition-colors"
            >
              导航
            </button>
          </div>
          {navigationInfo && (
            <div className="bg-green-50 p-4 rounded border border-green-200">
              {navigationInfo.error ? (
                <p className="text-red-600">{navigationInfo.error}</p>
              ) : (
                <>
                  <p><span className="font-semibold">GPS坐标:</span> {poiId === 'red_001' ? '25.23411225,118.20524049' : '25.23521235,118.20635159'}</p>
                  <p><span className="font-semibold">地标导航:</span> 从村口沿主路直行约200米，可见郑氏宗祠标识</p>
                  <p><span className="font-semibold">参考地标:</span> 传统闽南建筑风格的宗祠，门前有石狮</p>
                  <div className="mt-4 flex space-x-2">
                    <button
                      onClick={() => {
                        // 模拟打开地图
                        alert(`在地图应用中打开: 坐标 25.23411225,118.20524049\n注意：东里村部分景点在地图上可能未收录`);
                      }}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                    >
                      GPS导航
                    </button>
                    <button
                      onClick={() => {
                        // 模拟地标导航
                        alert(`地标导航: 从村口出发, 沿主路直行约200米可见郑氏宗祠标识,\n到达传统闽南建筑风格的宗祠(门前有石狮)`);
                      }}
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
                    >
                      地标导航
                    </button>
                  </div>
                  <div className="mt-3 p-3 bg-yellow-100 rounded text-sm">
                    <p className="font-semibold text-yellow-800">提示：</p>
                    <p>东里村部分景点在地图上未收录，GPS信号不佳时建议使用地标导航</p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* 进度模块 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">游览进度</h2>
          <div className="flex space-x-4">
            <button
              onClick={handleGetProgress}
              className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
            >
              查询进度
            </button>
          </div>
          {progress && (
            <div className="mt-4 bg-purple-50 p-4 rounded border border-purple-200">
              {progress.error ? (
                <p className="text-red-600">{progress.error}</p>
              ) : (
                <>
                  <p><span className="font-semibold">已访问:</span> {progress.visitedCount}/{progress.totalCount} 个景点</p>
                  <p><span className="font-semibold">完成度:</span> {progress.progress.toFixed(1)}%</p>
                  <p><span className="font-semibold">已访问景点:</span> {progress.visitedPois.join(', ')}</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* 系统监控模块 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">系统监控</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={handleGetReport}
              className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition-colors"
            >
              系统报告
            </button>
            <button
              onClick={handleGetProfile}
              className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition-colors"
            >
              用户画像
            </button>
          </div>
          <div className="space-y-4">
            {systemReport && (
              <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                <h3 className="font-semibold text-yellow-800">系统报告</h3>
                {systemReport.error ? (
                  <p className="text-red-600">{systemReport.error}</p>
                ) : (
                  <>
                    <p><span className="font-semibold">总交互数:</span> {systemReport.systemStats.totalInteractions}</p>
                    <p><span className="font-semibold">活跃用户:</span> {systemReport.systemStats.activeUsers}</p>
                    <p><span className="font-semibold">用户数:</span> {systemReport.userCount}</p>
                    <p><span className="font-semibold">总访问:</span> {systemReport.totalVisits}</p>
                  </>
                )}
              </div>
            )}
            {userProfile && (
              <div className="bg-indigo-50 p-4 rounded border border-indigo-200">
                <h3 className="font-semibold text-indigo-800">用户画像</h3>
                {userProfile.error ? (
                  <p className="text-red-600">{userProfile.error}</p>
                ) : (
                  <>
                    <p><span className="font-semibold">用户ID:</span> {userProfile.userId}</p>
                    <p><span className="font-semibold">交互次数:</span> {userProfile.interactionCount}</p>
                    <p><span className="font-semibold">访问景点:</span> {userProfile.poiVisits.join(', ')}</p>
                    <p><span className="font-semibold">兴趣主题:</span> {userProfile.favoriteTopics.join(', ')}</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 日志显示 */}
      <div className="bg-gray-800 text-gray-200 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-white">系统日志</h2>
        <div className="bg-gray-900 p-4 rounded h-64 overflow-y-auto font-mono text-sm">
          {logs.map((log, index) => (
            <div key={index} className="mb-1">{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgentDemoApp;