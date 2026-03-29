import { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import chinaGeoJSON from '../public/china.json';

// 旅游数据 - 可以轻松修改
const travelData: Record<string, string[]> = {
  "广东省": ["广州", "深圳", "揭阳", "清远", "汕头", "汕尾", "韶关"],
  "湖南省": ["长沙", "郴州", "衡阳", "湘潭", "湘西", "张家界", "株洲"],
  "四川省": ["成都"],
  "重庆市": ["重庆"],
  "福建省": ["福州", "漳州"],
  "广西壮族自治区": ["桂林"],
  "安徽省": ["黄山"],
  "江西省": ["景德镇", "南昌"],
  "河南省": ["开封", "商丘"],
  "湖北省": ["武汉"],
  "山东省": ["济南", "青岛"],
  "北京市": ["北京"],
  "香港特别行政区": ["香港"]
};

export default function MapComponent() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);
  
  const visitedProvinces = Object.keys(travelData);
  const totalProvinces = 34;
  const visitedCount = visitedProvinces.length;

  useEffect(() => {
    if (!chartRef.current) return;

    // 注册本地地图
    echarts.registerMap('china', chinaGeoJSON as any);

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 准备数据
    const mapData = (chinaGeoJSON as any).features.map((feature: any) => {
      const province = feature.properties.name;
      const isVisited = visitedProvinces.includes(province);
      return {
        name: province,
        value: isVisited ? 1 : 0,
        itemStyle: {
          areaColor: isVisited ? '#ffa726' : '#e0e0e0',
          borderColor: '#fff',
          borderWidth: 1
        },
        emphasis: {
          itemStyle: {
            areaColor: isVisited ? '#ff8c42' : '#bdbdbd'
          }
        }
      };
    });

    // 配置项
    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          const province = params.name;
          if (travelData[province]) {
            return `<div style="padding: 8px;">
              <div style="font-weight: bold; margin-bottom: 4px;">${province}</div>
              <div style="color: #666;">${travelData[province].join('、')}</div>
            </div>`;
          }
          return province;
        },
        backgroundColor: 'rgba(0,0,0,0.8)',
        borderColor: 'rgba(0,0,0,0.8)',
        textStyle: {
          color: '#fff'
        }
      },
      series: [
        {
          type: 'map',
          map: 'china',
          roam: true,
          zoom: 1.7,
          center: [105, 38],
          data: mapData,
          label: {
            show: true,
            fontSize: 7,
            color: '#666'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 9,
              fontWeight: 'bold'
            }
          }
        }
      ]
    };

    chartInstance.current.setOption(option);

    // 监听鼠标事件
    chartInstance.current.on('mouseover', (params: any) => {
      if (params.componentType === 'series') {
        setHoveredProvince(params.name);
      }
    });

    chartInstance.current.on('mouseout', () => {
      setHoveredProvince(null);
    });

    // 响应式
    const handleResize = () => {
      chartInstance.current?.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, []);

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100">
      {/* 提示文字 */}
      <div className="text-center mb-4">
        <p className="text-sm text-gray-500">提示：地图可放大缩小查看细节</p>
      </div>
      {/* 中国地图 */}
      <div 
        ref={chartRef} 
        className="w-full aspect-[4/3] md:aspect-[16/9]"
        style={{ minHeight: '400px' }}
      />
      
      {/* 统计信息 */}
      <div className="mt-6 flex items-center justify-between bg-gray-50 rounded-2xl p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-400 rounded"></div>
            <span className="text-sm text-gray-600">已点亮</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded"></div>
            <span className="text-sm text-gray-600">未点亮</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-orange-500">{visitedCount}</span>
          <span className="text-gray-500"> / {totalProvinces} 个省级行政区</span>
        </div>
      </div>
      
      {/* 已点亮省份列表 */}
      <div className="mt-6">
        <h4 className="font-bold text-gray-800 mb-3">已点亮省份</h4>
        <div className="flex flex-wrap gap-2">
          {visitedProvinces.map(province => (
            <span 
              key={province}
              className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
            >
              {province}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
