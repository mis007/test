import React, { useState, useEffect } from 'react';
import { invoke } from '../services/api';
import { cacheManager } from '../../utils/performance';
import { LoadingOverlay, notificationManager } from '../common/UIComponents';
import { errorHandler, AppError } from '../../utils/errorHandler';

interface POI {
  id: string;
  name: string;
  description: string;
  distance: number;
  coordinates: [number, number];
}

const Navigation: React.FC = () => {
  const [currentLocation, setCurrentLocation] = useState<[number, number] | null>(null);
  const [nearbyPOIs, setNearbyPOIs] = useState<POI[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 获取当前位置（模拟）
    const getCurrentLocation = () => {
      // 在实际应用中，这里会使用GPS或地标定位
      // 现在我们使用模拟位置
      return [25.5678, 118.1234] as [number, number];
    };

    const location = getCurrentLocation();
    setCurrentLocation(location);

    // 获取附近的景点
    fetchNearbyPOIs(location[0], location[1]);
  }, []);

  const fetchNearbyPOIs = async (lat: number, lng: number) => {
    // 尝试从缓存获取数据
    const cacheKey = `nearby_pois_${lat.toFixed(6)}_${lng.toFixed(6)}_500`;
    const cachedData = cacheManager.get<{ pois: POI[] }>(cacheKey);
    
    if (cachedData) {
      setNearbyPOIs(cachedData.pois);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      // 调用后端获取附近景点
      const result = await invoke('get_nearby_pois', { 
        lat, 
        lng, 
        radius: 500.0 // 500米半径
      });
      
      // @ts-ignore
      const pois: POI[] = result.pois || [];
      setNearbyPOIs(pois);
      
      // 将数据存入缓存（缓存1分钟）
      cacheManager.set(cacheKey, { pois }, 60000);
      
      // 显示成功通知
      if (pois.length > 0) {
        notificationManager.show('info', '附近景点', `找到 ${pois.length} 个附近景点`);
      }
    } catch (error) {
      const appError = errorHandler.handleApiError(error);
      errorHandler.logError(appError, 'Navigation.fetchNearbyPOIs');
      setError(errorHandler.displayUserMessage(appError));
      notificationManager.show('error', '导航错误', errorHandler.displayUserMessage(appError));
    } finally {
      setLoading(false);
    }
  };

  const navigateToPOI = (poiId: string) => {
    // 在实际应用中，这里会启动导航功能
    notificationManager.show('info', '导航启动', `开始导航到景点 ${poiId}`);
  };

  return (
    <div className="p-4 relative">
      <LoadingOverlay isLoading={loading} message="正在搜索附近景点..." />
      <h1 className="text-xl font-bold mb-4">附近景点</h1>
      
      {currentLocation ? (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            当前位置: {currentLocation[0].toFixed(6)}, {currentLocation[1].toFixed(6)}
          </p>
        </div>
      ) : (
        <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
          <p className="text-sm text-yellow-800">正在获取当前位置...</p>
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
      
      <div className="space-y-3">
        {nearbyPOIs.map((poi) => (
          <div key={poi.id} className="p-4 bg-white rounded-lg shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{poi.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{poi.description}</p>
                <p className="text-xs text-blue-600 mt-2">{poi.distance.toFixed(0)}米</p>
              </div>
              <button
                onClick={() => navigateToPOI(poi.id)}
                className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
              >
                导航
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {nearbyPOIs.length === 0 && !loading && !error && (
        <div className="text-center py-8 text-gray-500">
          附近暂无景点信息
        </div>
      )}
    </div>
  );
};

export default Navigation;