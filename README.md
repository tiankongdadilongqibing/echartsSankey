# ECharts桑基图API详细演示项目

这是一个全面的ECharts桑基图演示项目，展示了桑基图的各种配置选项和交互功能。

## 项目特性

### 1. 基础桑基图演示
- 动态节点数量控制（3-8个）
- 自动布局算法
- 交互式数据更新

### 2. 高级配置桑基图
- 多种颜色模式（分类、渐变、自定义）
- 样式定制（节点边框、连接线透明度）
- 供应链流程示例

### 3. 动态数据更新演示
- 动态添加新节点
- 随机更新连接线流量值
- 实时数据渲染

## 桑基图主要API

### 基础配置
```javascript
series: [{
    type: 'sankey',
    layout: 'none',           // 布局方式
    data: [],                 // 节点数据
    links: [],                // 连接线数据
    orient: 'horizontal',     // 方向
    nodeWidth: 20,            // 节点宽度
    nodeGap: 8,              // 节点间距
    nodeAlign: 'justify'      // 节点对齐方式
}]
```

### 节点数据格式
```javascript
data: [{
    name: '节点名称',           // 节点标识
    value: 100,              // 节点值
    itemStyle: {              // 节点样式
        color: '#ff6b6b'      // 节点颜色
    }
}]
```

### 连接线数据格式
```javascript
links: [{
    source: '源节点名称',      // 起始节点
    target: '目标节点名称',    // 目标节点
    value: 50,               // 流量值
    lineStyle: {             // 连接线样式
        color: 'source',      // 颜色模式
        curveness: 0.5,      // 弯曲度
        opacity: 0.6          // 透明度
    }
}]
```

## 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 启动项目
```bash
npm start
```

项目将在 `http://localhost:8080` 启动。

## 项目结构

```
echarts-sankey-demo/
├── index.html          # 主页面
├── sankey-demo.js      # 桑基图功能实现
├── package.json        # 项目配置
└── README.md          # 项目说明
```

## 技术栈

- **前端**: 原生JavaScript
- **图表库**: ECharts 5.4.3
- **开发服务器**: live-server
- **样式**: CSS3 + 渐变效果
