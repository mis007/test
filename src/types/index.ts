// POI类型定义
export interface Poi {
  id: string;
  name: string;
  desc: string;
  intro_voice: string;
  gps: [number, number]; // [经度, 纬度]
  recognizable: string[];
  duration: string;
  tips: string;
  related_knowledge: string[];
  shopping?: Array<{
    name: string;
    price: number;
  }>;
}

// 路线类型定义
export interface Route {
  id: string;
  name: string;
  type: string;
  pois: Poi[];
}

// 用户类型定义
export interface User {
  id: string;
  phone?: string;
  login_type: string;
  created_at: Date;
  last_active: Date;
}