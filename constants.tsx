import React from 'react';
import { Category } from './types';
import { 
  Globe2, 
  TrainFront, 
  BedDouble, 
  Map, 
  Coffee, 
  Umbrella,
} from 'lucide-react';

export const TRAVEL_CATEGORIES: Category[] = [
  {
    id: 'booking',
    title: '综合预订',
    icon: <Globe2 className="w-6 h-6 text-amber-600" />,
    items: [
      { name: '携程', description: '一站式旅行服务', tag: '综合', url: '#' },
      { name: '飞猪', description: '阿里旗下旅行平台', tag: '优惠', url: '#' },
      { name: '去哪儿旅行', description: '聪明你的旅行', tag: '比价', url: '#' },
      { name: 'Booking', description: '全球住宿预订', tag: '国际', url: '#' },
    ]
  },
  {
    id: 'transport',
    title: '交通出行',
    icon: <TrainFront className="w-6 h-6 text-amber-600" />,
    items: [
      { name: '12306', description: '官方火车票预订', tag: '官方', url: '#' },
      { name: '航旅纵横', description: '权威航班动态', tag: '实时', url: '#' },
    ]
  },
  {
    id: 'accommodation',
    title: '酒店住宿',
    icon: <BedDouble className="w-6 h-6 text-amber-600" />,
    items: [
      { name: '华住会', description: '中文酒店集团', tag: '连锁', url: '#' },
      { name: '爱彼迎', description: '特色民宿体验', tag: '民宿', url: '#' },
      { name: 'Hostelworld', description: '青年旅舍全球订', tag: '青旅', url: '#' },
    ]
  },
  {
    id: 'planning',
    title: '行程规划',
    icon: <Map className="w-6 h-6 text-amber-600" />,
    items: [
      { name: '猫途鹰', description: '海量真实点评', tag: '点评', url: '#' },
      { name: '马蜂窝', description: '旅行灵感攻略', tag: '攻略', url: '#' },
    ]
  },
  {
    id: 'local',
    title: '本地生活',
    icon: <Coffee className="w-6 h-6 text-amber-600" />,
    items: [
      { name: '滴滴出行', description: '便捷打车服务', tag: '出行', url: '#' },
      { name: '美团', description: '本地美食生活', tag: '团购', url: '#' },
      { name: '高德地图', description: '精准导航探索', tag: '地图', url: '#' },
    ]
  },
  {
    id: 'tools',
    title: '实用工具',
    icon: <Umbrella className="w-6 h-6 text-amber-600" />,
    items: [
      { name: 'Windy', description: '专业天气风向', tag: '气象', url: '#' },
    ]
  }
];