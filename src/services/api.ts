/**
 * API 服务 - 替代 Tauri 的 invoke 调用
 * 这是一个模拟服务层，用于替代原有的 Tauri 后端调用
 */

// 模拟延迟
const mockDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// API 响应类型
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * 模拟 Tauri 的 invoke 函数
 * @param command - 命令名称
 * @param args - 命令参数
 */
export async function invoke<T = any>(command: string, args?: any): Promise<T> {
  await mockDelay(300);

  switch (command) {
    case 'test_database_connection':
      return '数据库连接正常：Redis、Qdrant、PostgreSQL 均已连接' as T;

    case 'get_attractions':
      return getMockAttractions() as T;

    case 'get_attraction_detail':
      return getMockAttractionDetail(args?.id) as T;

    case 'upload_content':
      return handleMockUpload(args) as T;

    case 'review_content':
      return handleMockReview(args) as T;

    case 'get_routes':
      return getMockRoutes() as T;

    case 'get_route_detail':
      return getMockRouteDetail(args?.id) as T;

    default:
      throw new Error(`未知的命令: ${command}`);
  }
}

// 模拟景点数据
function getMockAttractions() {
  return [
    {
      id: 1,
      name: '东里古街',
      description: '保存完好的明清古街，体验传统建筑之美',
      type: 'cultural',
      image: '/images/ancient-street.jpg'
    },
    {
      id: 2,
      name: '竹海公园',
      description: '万亩竹林，空气清新，是天然氧吧',
      type: 'natural',
      image: '/images/bamboo-forest.jpg'
    },
    {
      id: 3,
      name: '农家体验园',
      description: '体验农耕文化，品尝地道农家菜',
      type: 'experience',
      image: '/images/farm.jpg'
    }
  ];
}

// 模拟景点详情
function getMockAttractionDetail(id: number) {
  return {
    id,
    name: '东里古街',
    description: '保存完好的明清古街，体现了传统建筑艺术的精髓。这里有青石板路、古朴的木质建筑、精美的雕刻装饰。',
    type: 'cultural',
    rating: 4.8,
    reviews: 328,
    openTime: '08:00-18:00',
    ticketPrice: '免费',
    facilities: ['停车场', '卫生间', '休息区', '导览服务'],
    images: ['/images/ancient-street-1.jpg', '/images/ancient-street-2.jpg'],
    location: {
      lat: 28.5,
      lng: 115.8
    }
  };
}

// 模拟路线数据
function getMockRoutes() {
  return [
    {
      id: 1,
      name: '文化探索之旅',
      description: '深度体验东里村的历史文化',
      duration: '4小时',
      attractions: [1, 2],
      difficulty: '简单'
    },
    {
      id: 2,
      name: '自然风光游',
      description: '享受大自然的宁静与美好',
      duration: '3小时',
      attractions: [2, 3],
      difficulty: '中等'
    }
  ];
}

// 模拟路线详情
function getMockRouteDetail(id: number) {
  return {
    id,
    name: '文化探索之旅',
    description: '深度体验东里村的历史文化，了解当地风土人情',
    duration: '4小时',
    distance: '3.2公里',
    attractions: [
      { id: 1, name: '东里古街', order: 1, stayTime: '90分钟' },
      { id: 2, name: '竹海公园', order: 2, stayTime: '60分钟' }
    ],
    difficulty: '简单',
    highlights: ['古建筑', '传统手工艺', '自然风光'],
    notes: ['建议穿舒适的鞋子', '携带相机', '注意防晒']
  };
}

// 模拟内容上传
function handleMockUpload(args: any) {
  return {
    success: true,
    message: '内容上传成功',
    id: Date.now()
  };
}

// 模拟内容审核
function handleMockReview(args: any) {
  return {
    success: true,
    message: '审核操作已提交',
    status: args?.approved ? 'approved' : 'rejected'
  };
}

export default { invoke };
