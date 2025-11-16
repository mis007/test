import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'wouter';
import { invoke } from '../services/api';
import { cacheManager, useDebounce } from '../utils/performance';
import { LoadingOverlay, notificationManager } from '../components/common/UIComponents';
import { errorHandler, AppError } from '../utils/errorHandler';

interface POI {
  id: string;
  name: string;
  description: string;
  duration: string;
  tips: string;
  coordinates: [number, number];
}

const RouteDetail: React.FC = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [pois, setPois] = useState<POI[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const debouncedType = useDebounce(type, 300);

  useEffect(() => {
    const fetchRouteData = async () => {
      if (!debouncedType) return;
      
      // 尝试从缓存获取数据
      const cacheKey = `route_pois_${debouncedType}`;
      const cachedData = cacheManager.get<{ pois: POI[] }>(cacheKey);
      
      if (cachedData) {
        setPois(cachedData.pois);
        setLoading(false);
        notificationManager.show('info', '路线加载', `从缓存加载了 ${cachedData.pois.length} 个景点`);
        return;
      }
      
      try {
        setLoading(true);
        const result = await invoke('get_route_pois', { routeType: debouncedType });
        // @ts-ignore
        const routeData = { pois: result.pois || [] };
        setPois(routeData.pois);
        
        // 将数据存入缓存
        cacheManager.set(cacheKey, routeData, 300000); // 缓存5分钟
        
        // 显示成功通知
        notificationManager.show('success', '路线加载成功', `加载了 ${routeData.pois.length} 个景点`);
      } catch (err) {
        const appError = errorHandler.handleApiError(err);
        errorHandler.logError(appError, 'RouteDetail.fetchRouteData');
        setError(errorHandler.displayUserMessage(appError));
        notificationManager.show('error', '路线加载错误', errorHandler.displayUserMessage(appError));
      } finally {
        setLoading(false);
      }
    };

    fetchRouteData();
  }, [debouncedType]);

  if (loading) {
    return (
      <div className="relative h-64">
        <LoadingOverlay isLoading={true} message="正在加载路线信息..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center">
        <h1 className="text-xl font-bold mb-4">错误</h1>
        <p className="text-red-500 mb-4">{error}</p>
        <button 
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => navigate('/')}
        >
          返回首页
        </button>
      </div>
    );
  }

  const routeName = debouncedType === 'red' ? '红色革命之旅' : '自然生态路线';

  return (
    <div className="p-4 relative">
      <LoadingOverlay isLoading={false} />
      <div className="flex items-center mb-4">
        <button 
          className="mr-4 text-gray-600"
          onClick={() => navigate('/')}
        >
          ← 返回
        </button>
        <h1 className="text-xl font-bold">{routeName}</h1>
      </div>
      
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">路线信息</h2>
        <p className="text-gray-600">包含 {pois.length} 个景点</p>
        <p className="text-gray-600">预估游览时间: {pois.reduce((acc, poi) => {
          const minutes = parseInt(poi.duration) || 0;
          return acc + minutes;
        }, 0)} 分钟</p>
      </div>
      
      <div className="space-y-4">
        {pois.map((poi, index) => (
          <div 
            key={poi.id} 
            className="p-4 bg-white rounded-lg shadow cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate(`/attraction/${poi.id}`)}
          >
            <div className="flex items-start">
              <div className="mr-3 bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold">{index + 1}. {poi.name}</h3>
                  <span className="text-sm text-gray-500">{poi.duration}</span>
                </div>
                <p className="text-gray-600 mt-1 text-sm">{poi.description}</p>
                <div className="mt-2 text-xs text-blue-600">点击查看详情 →</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RouteDetail;