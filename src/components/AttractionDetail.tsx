import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'wouter';
import { invoke } from '../services/api';
import { cacheManager, useDebounce } from '../utils/performance';
import { notificationManager } from '../components/common/UIComponents';
import { errorHandler, AppError } from '../utils/errorHandler';
import { LoadingState } from '../utils/loadingManager';

interface ShoppingItem {
  name: string;
  price: number;
}

interface POI {
  id: string;
  name: string;
  description: string;
  intro_voice: string;
  gps: [number, number];
  recognizable: string[];
  duration: string;
  tips: string;
  related_knowledge: string[];
  shopping?: ShoppingItem[];
}

const AttractionDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [poi, setPoi] = useState<POI | null>(null);
  const [loading, setLoading] = useState(true);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const debouncedId = useDebounce(id, 300);

  useEffect(() => {
    const fetchPoiData = async () => {
      if (!debouncedId) return;
      
      // 尝试从缓存获取数据
      const cacheKey = `poi_${debouncedId}`;
      const cachedData = cacheManager.get<POI>(cacheKey);
      
      if (cachedData) {
        setPoi(cachedData);
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        // 在实际实现中，这里会有一个获取特定POI的后端命令
        // 现在我们通过获取路线数据并查找特定ID的POI来模拟
        const routeType = debouncedId?.startsWith('red') ? 'red' : 'green';
        if (routeType) {
          const result = await invoke('get_route_pois', { routeType });
          const foundPoi = result.pois.find((p: POI) => p.id === debouncedId);
          if (foundPoi) {
            setPoi(foundPoi);
            // 将数据存入缓存
            cacheManager.set(cacheKey, foundPoi, 300000); // 缓存5分钟
          } else {
            setError('景点未找到');
          }
        } else {
          setError('无效的景点ID');
        }
      } catch (error) {
        const appError = errorHandler.handleApiError(error);
        errorHandler.logError(appError, 'AttractionDetail.fetchPoiData');
        setError(errorHandler.displayUserMessage(appError));
      } finally {
        setLoading(false);
      }
    };

    fetchPoiData();
  }, [debouncedId]);

  const handleAIQuestion = async () => {
    if (!poi) return;
    
    try {
      const response = await invoke('agent_b_ask', { query: `关于${poi.name}的详细信息` });
      setAiResponse(response as string);
    } catch (error) {
      const appError = errorHandler.handleApiError(error);
      errorHandler.logError(appError, 'AttractionDetail.handleAIQuestion');
      setAiResponse('抱歉，暂时无法获取AI回答。');
      notificationManager.show('error', 'AI问答错误', errorHandler.displayUserMessage(appError));
    }
  };

  const handleVoiceRecognition = () => {
    // 在实际实现中，这里会调用语音识别服务
    notificationManager.show('info', '语音识别', '语音识别功能需要在实际应用中实现');
  };

  const handleImageRecognition = () => {
    // 在实际实现中，这里会调用图像识别服务
    notificationManager.show('info', '拍照识别', '拍照识别功能需要在实际应用中实现');
  };

  if (loading) {
    return (
      <div className="h-64">
        <LoadingState 
          loadingKey="attraction-detail" 
          isLoading={true} 
          delay={200}
        >
          <div>加载中...</div>
        </LoadingState>
      </div>
    );
  }

  if (error || !poi) {
    return (
      <div className="p-4 text-center">
        <h1 className="text-xl font-bold mb-4">错误</h1>
        <p className="text-red-500 mb-4">{error || '景点未找到'}</p>
        <button 
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => navigate(-1)}
        >
          返回上页
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex items-center mb-4">
        <button 
          className="mr-4 text-gray-600"
          onClick={() => navigate(-1)}
        >
          ← 返回
        </button>
        <h1 className="text-xl font-bold">{poi.name}</h1>
      </div>
      
      <div className="mb-4 bg-gray-200 border-2 border-dashed rounded-xl w-full h-48" />
      
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">景点介绍</h2>
        <p className="text-gray-700">{poi.description}</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800">游览时长</h3>
          <p className="text-blue-600">{poi.duration}</p>
        </div>
        <div className="p-3 bg-green-50 rounded-lg">
          <h3 className="font-semibold text-green-800">小贴士</h3>
          <p className="text-green-600">{poi.tips}</p>
        </div>
      </div>
      
      {poi.shopping && poi.shopping.length > 0 && (
        <div className="mb-6 p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">特色商品</h2>
          <div className="space-y-2">
            {poi.shopping.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span>{item.name}</span>
                <span className="font-semibold text-blue-600">¥{item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-3">AI智能问答</h2>
        <div className="flex space-x-2 mb-3">
          <button 
            className="flex-1 py-2 px-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
            onClick={handleAIQuestion}
          >
            询问AI
          </button>
          <button 
            className="flex-1 py-2 px-3 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
            onClick={handleVoiceRecognition}
          >
            语音提问
          </button>
          <button 
            className="flex-1 py-2 px-3 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors text-sm"
            onClick={handleImageRecognition}
          >
            拍照识别
          </button>
        </div>
        
        {aiResponse && (
          <div className="mt-3 p-3 bg-gray-50 rounded">
            <p className="text-gray-700">{aiResponse}</p>
          </div>
        )}
      </div>
      
      <div className="p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-3">相关知识</h2>
        <div className="flex flex-wrap gap-2">
          {poi.related_knowledge.map((knowledge, index) => (
            <span 
              key={index} 
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
            >
              {knowledge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttractionDetail;