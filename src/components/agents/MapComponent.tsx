import React, { useState } from 'react';

interface Poi {
  id: string;
  name: string;
  description: string;
  route: string;
  coord: string;
  images: string[];
  audio_url: string;
  offline_navigation: {
    reference_point: string;
    directions: string;
    landmark_description: string;
  };
  intro_voice: string;
  recognizable: string[];
  duration: string;
  open_time: string;
  tips: string;
  related_knowledge: string[];
  shopping: {
    name: string;
    price: number;
  }[];
}

const MapComponent: React.FC = () => {
  const [selectedPoi, setSelectedPoi] = useState<Poi | null>(null);

  // 使用真实的POI数据
  const pois: Poi[] = [
    {
      id: "poi_donglired_xinhaijinianguan001",
      name: "永春辛亥革命纪念馆",
      description: "为弘扬郑玉指精神而建，30多位华侨追随孙中山，捐资革命。",
      route: "red",
      coord: "25.23411225,118.20524049",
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

  // 模拟地图点击事件
  const handleMapClick = (poi: Poi) => {
    setSelectedPoi(poi);
  };

  // 模拟打开外部地图应用
  const openExternalMap = (poi: Poi) => {
    const [lat, lng] = poi.coord.split(',').map(Number);
    // 在实际应用中，这里会打开系统地图应用
    alert(`在地图应用中打开: ${poi.name}\n坐标: ${lat}, ${lng}`);
  };

  // 使用地标导航
  const useLandmarkNavigation = (poi: Poi) => {
    alert(`地标导航: ${poi.offline_navigation.reference_point}\n${poi.offline_navigation.directions}\n到达: ${poi.offline_navigation.landmark_description}`);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">东里村景点地图</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 地图区域 */}
        <div className="lg:col-span-2 bg-gray-200 rounded-lg h-96 relative border-2 border-gray-300">
          <div className="w-full h-full bg-blue-50 relative overflow-hidden">
            {/* 模拟地图背景 */}
            <div className="absolute inset-0 bg-green-100">
              {/* 模拟道路 */}
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-500 transform -translate-y-1/2"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-gray-500 transform -translate-x-1/2"></div>
              
              {/* 模拟景点标记 */}
              <div 
                className="absolute w-8 h-8 bg-red-600 rounded-full border-2 border-white shadow-lg cursor-pointer transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-white font-bold text-lg"
                style={{ left: '50%', top: '50%' }}
                onClick={() => handleMapClick(pois[0])}
              >
                纪
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                  {pois[0].name}
                </div>
              </div>
              
              {/* 村庄建筑标记 */}
              <div 
                className="absolute w-6 h-6 bg-gray-600 rounded border border-white shadow transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: '45%', top: '45%' }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-1 py-0.5 rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                  东里郑氏宗祠
                </div>
              </div>
              
              <div 
                className="absolute w-6 h-6 bg-gray-500 rounded border border-white shadow transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: '55%', top: '55%' }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-1 py-0.5 rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                  村口
                </div>
              </div>
            </div>
            
            {/* 地图控件 */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button 
                className="bg-white p-2 rounded shadow-md hover:bg-gray-100 font-bold"
                onClick={() => alert('放大地图')}
              >
                +
              </button>
              <button 
                className="bg-white p-2 rounded shadow-md hover:bg-gray-100 font-bold"
                onClick={() => alert('缩小地图')}
              >
                -
              </button>
            </div>
            
            {/* 地图中心标记 */}
            <div 
              className="absolute w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: '50%', top: '50%' }}
            ></div>
          </div>
        </div>
        
        {/* 景点信息区域 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">景点信息</h2>
          
          {selectedPoi ? (
            <div>
              <h3 className="text-lg font-bold text-blue-700">{selectedPoi.name}</h3>
              <p className="mt-2 text-gray-600">{selectedPoi.description}</p>
              
              <div className="mt-4">
                <p><span className="font-semibold">路线类型:</span> {selectedPoi.route === 'red' ? '红色革命路线' : '自然生态路线'}</p>
                <p><span className="font-semibold">参观时长:</span> {selectedPoi.duration}</p>
                <p><span className="font-semibold">开放时间:</span> {selectedPoi.open_time}</p>
                <p><span className="font-semibold">坐标:</span> {selectedPoi.coord}</p>
              </div>
              
              <div className="mt-4">
                <h4 className="font-semibold">地标导航:</h4>
                <p className="text-sm"><span className="font-semibold">参考点:</span> {selectedPoi.offline_navigation.reference_point}</p>
                <p className="text-sm"><span className="font-semibold">方向:</span> {selectedPoi.offline_navigation.directions}</p>
                <p className="text-sm"><span className="font-semibold">地标描述:</span> {selectedPoi.offline_navigation.landmark_description}</p>
              </div>
              
              <div className="mt-4">
                <h4 className="font-semibold">特色商品:</h4>
                <ul className="list-disc pl-5 text-sm">
                  {selectedPoi.shopping.map((item, index) => (
                    <li key={index}>{item.name} - {item.price}元</li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-6 space-y-3">
                <button
                  onClick={() => openExternalMap(selectedPoi)}
                  className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  GPS导航
                </button>
                
                <button
                  onClick={() => useLandmarkNavigation(selectedPoi)}
                  className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors"
                >
                  地标导航
                </button>
              </div>
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">
              <p>点击地图上的标记查看景点详情</p>
              <div className="mt-4 space-y-2">
                {pois.map(poi => (
                  <div 
                    key={poi.id}
                    className="p-3 rounded cursor-pointer bg-red-100 hover:bg-red-200 transition-colors"
                    onClick={() => handleMapClick(poi)}
                  >
                    <div className="flex items-center">
                      <div className="w-4 h-4 rounded-full mr-2 bg-red-500"></div>
                      <span>{poi.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 bg-blue-50 p-4 rounded border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">使用说明</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-blue-700">
          <li>红色标记代表红色革命路线景点</li>
          <li>点击地图上的标记或列表中的景点查看详细信息</li>
          <li>GPS信号不佳时，建议使用地标导航功能</li>
          <li>地标导航提供更可靠的定位方式，适用于山区环境</li>
        </ul>
      </div>
    </div>
  );
};

export default MapComponent;