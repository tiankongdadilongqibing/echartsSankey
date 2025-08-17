# ECharts桑基图API详细参考

## 基础配置选项

### series[].type
- **类型**: string
- **默认值**: 'sankey'
- **说明**: 图表类型，必须设置为 'sankey'

### series[].layout
- **类型**: string
- **可选值**: 'none' | 'left' | 'right' | 'center'
- **默认值**: 'none'
- **说明**: 节点布局方式
  - `'none'`: 无自动布局，使用数据中的位置信息
  - `'left'`: 左对齐布局
  - `'right'`: 右对齐布局
  - `'center'`: 居中对齐布局

### series[].orient
- **类型**: string
- **可选值**: 'horizontal' | 'vertical'
- **默认值**: 'horizontal'
- **说明**: 桑基图的方向
  - `'horizontal'`: 水平方向（从左到右）
  - `'vertical'`: 垂直方向（从上到下）

### series[].nodeWidth
- **类型**: number
- **默认值**: 20
- **说明**: 节点的宽度

### series[].nodeGap
- **类型**: number
- **默认值**: 8
- **说明**: 同一列中节点之间的间距

### series[].nodeAlign
- **类型**: string
- **可选值**: 'justify' | 'left' | 'right' | 'center'
- **默认值**: 'justify'
- **说明**: 节点对齐方式
  - `'justify'`: 两端对齐，节点均匀分布
  - `'left'`: 左对齐
  - `'right'`: 右对齐
  - `'center'`: 居中对齐

## 数据配置

### series[].data
- **类型**: Array
- **说明**: 节点数据数组

#### 节点数据项属性
```javascript
{
    name: string,           // 节点名称，必须唯一
    value: number,          // 节点值，用于计算节点大小
    itemStyle: {            // 节点样式
        color: string,      // 节点颜色
        borderColor: string, // 边框颜色
        borderWidth: number, // 边框宽度
        borderRadius: number // 圆角半径
    },
    label: {                // 标签配置
        show: boolean,      // 是否显示标签
        position: string,   // 标签位置：'left' | 'right' | 'top' | 'bottom'
        fontSize: number,   // 字体大小
        color: string       // 标签颜色
    },
    x: number,              // 节点x坐标（layout为'none'时生效）
    y: number               // 节点y坐标（layout为'none'时生效）
}
```

### series[].links
- **类型**: Array
- **说明**: 连接线数据数组

#### 连接线数据项属性
```javascript
{
    source: string,         // 源节点名称，必须存在于data中
    target: string,         // 目标节点名称，必须存在于data中
    value: number,          // 流量值，决定连接线宽度
    lineStyle: {            // 连接线样式
        color: string,      // 连接线颜色
        opacity: number,    // 透明度 0-1
        curveness: number,  // 弯曲度 0-1
        width: number       // 连接线宽度
    }
}
```

## 样式配置

### series[].itemStyle
- **类型**: Object
- **说明**: 节点样式配置

```javascript
itemStyle: {
    color: string,          // 节点颜色
    borderColor: string,    // 边框颜色
    borderWidth: number,    // 边框宽度
    borderRadius: number,   // 圆角半径
    shadowBlur: number,    // 阴影模糊度
    shadowColor: string,   // 阴影颜色
    shadowOffsetX: number, // 阴影x偏移
    shadowOffsetY: number  // 阴影y偏移
}
```

### series[].lineStyle
- **类型**: Object
- **说明**: 连接线样式配置

```javascript
lineStyle: {
    color: string | 'source' | 'target' | 'gradient', // 颜色模式
    opacity: number,        // 透明度 0-1
    curveness: number,      // 弯曲度 0-1
    width: number,          // 连接线宽度
    borderColor: string,    // 边框颜色
    borderWidth: number,    // 边框宽度
    shadowBlur: number,     // 阴影模糊度
    shadowColor: string,    // 阴影颜色
    shadowOffsetX: number,  // 阴影x偏移
    shadowOffsetY: number   // 阴影y偏移
}
```

#### 连接线颜色模式详解
- `'source'`: 使用源节点的颜色
- `'target'`: 使用目标节点的颜色
- `'gradient'`: 使用渐变色（从源节点到目标节点）
- 自定义颜色值：`'#ff0000'`, `'rgb(255,0,0)'` 等

### series[].label
- **类型**: Object
- **说明**: 标签配置

```javascript
label: {
    show: boolean,          // 是否显示标签
    position: string,       // 标签位置
    distance: number,       // 标签与节点的距离
    fontSize: number,       // 字体大小
    color: string,          // 字体颜色
    backgroundColor: string, // 背景色
    borderRadius: number,   // 背景圆角
    padding: Array,         // 内边距 [top, right, bottom, left]
    formatter: string | Function // 标签内容格式化
}
```

## 交互配置

### series[].draggable
- **类型**: boolean
- **默认值**: false
- **说明**: 是否开启节点拖拽

### series[].focusNodeAdjacency
- **类型**: boolean
- **默认值**: false
- **说明**: 是否聚焦相邻节点

### series[].emphasis
- **类型**: Object
- **说明**: 高亮状态配置

```javascript
emphasis: {
    focus: string,          // 聚焦模式：'adjacency' | 'series'
    itemStyle: {            // 高亮时的节点样式
        color: string,
        borderColor: string,
        borderWidth: number
    },
    lineStyle: {            // 高亮时的连接线样式
        color: string,
        opacity: number,
        width: number
    },
    label: {                // 高亮时的标签样式
        fontSize: number,
        color: string
    }
}
```

### series[].select
- **类型**: Object
- **说明**: 选中状态配置

```javascript
select: {
    itemStyle: {            // 选中时的节点样式
        color: string,
        borderColor: string
    },
    lineStyle: {            // 选中时的连接线样式
        color: string,
        opacity: number
    }
}
```

### series[].selectedMode
- **类型**: boolean | string
- **默认值**: false
- **说明**: 选中模式
  - `false`: 关闭选中
  - `true`: 开启选中
  - `'single'`: 单选
  - `'multiple'`: 多选

## 动画配置

### series[].animation
- **类型**: boolean
- **默认值**: true
- **说明**: 是否开启动画

### series[].animationDuration
- **类型**: number
- **默认值**: 1000
- **说明**: 动画时长，单位毫秒

### series[].animationEasing
- **类型**: string
- **默认值**: 'cubicOut'
- **说明**: 缓动函数
  - `'linear'`: 线性
  - `'cubicIn'`: 三次方缓入
  - `'cubicOut'`: 三次方缓出
  - `'cubicInOut'`: 三次方缓入缓出
  - `'elasticOut'`: 弹性缓出
  - `'bounceOut'`: 弹跳缓出

### series[].animationDelay
- **类型**: number | Function
- **默认值**: 0
- **说明**: 动画延迟

### series[].animationDelayUpdate
- **类型**: number | Function
- **默认值**: 0
- **说明**: 数据更新时的动画延迟

## 层级配置

### series[].levels
- **类型**: Array
- **说明**: 层级配置，用于控制不同层级的样式

```javascript
levels: [{
    depth: number,          // 层级深度，从0开始
    itemStyle: {            // 该层级节点的样式
        color: string,
        borderColor: string
    },
    lineStyle: {            // 该层级连接线的样式
        color: string,
        opacity: number
    },
    label: {                // 该层级标签的样式
        fontSize: number,
        color: string
    }
}]
```

## 事件配置

### 支持的事件类型
- `click`: 点击事件
- `dblclick`: 双击事件
- `mousedown`: 鼠标按下事件
- `mouseup`: 鼠标释放事件
- `mouseover`: 鼠标悬停事件
- `mouseout`: 鼠标离开事件
- `mousemove`: 鼠标移动事件
- `globalout`: 鼠标离开图表区域事件

### 事件参数
```javascript
chart.on('click', function(params) {
    console.log('事件类型:', params.type);
    console.log('组件类型:', params.componentType);
    console.log('数据类型:', params.dataType);
    
    if (params.dataType === 'node') {
        console.log('节点名称:', params.name);
        console.log('节点值:', params.value);
        console.log('节点数据:', params.data);
    } else if (params.dataType === 'edge') {
        console.log('连接线源节点:', params.data.source);
        console.log('连接线目标节点:', params.data.target);
        console.log('连接线值:', params.data.value);
    }
});
```

## 工具提示配置

### tooltip
```javascript
tooltip: {
    trigger: 'item',        // 触发类型：'item' | 'axis' | 'none'
    triggerOn: 'mousemove', // 触发条件：'mousemove' | 'click' | 'mousemove|click'
    formatter: string | Function, // 提示框内容格式化
    backgroundColor: string, // 背景色
    borderColor: string,    // 边框颜色
    borderWidth: number,    // 边框宽度
    padding: Array,         // 内边距
    textStyle: {            // 文字样式
        color: string,
        fontSize: number
    }
}
```

## 图例配置

### legend
```javascript
legend: {
    data: Array,            // 图例数据
    orient: string,         // 图例方向：'horizontal' | 'vertical'
    left: string | number,  // 左边距
    top: string | number,   // 上边距
    right: string | number, // 右边距
    bottom: string | number, // 下边距
    itemWidth: number,      // 图例标记宽度
    itemHeight: number,     // 图例标记高度
    textStyle: {            // 文字样式
        color: string,
        fontSize: number
    }
}
```

## 响应式配置

### 监听窗口大小变化
```javascript
window.addEventListener('resize', function() {
    chart.resize();
});
```

### 使用百分比布局
```javascript
option = {
    grid: {
        left: '10%',
        right: '10%',
        top: '10%',
        bottom: '10%'
    }
};
```

## 性能优化建议

1. **控制数据量**: 节点数量建议控制在50个以内
2. **避免频繁更新**: 使用 `setOption()` 时传入 `notMerge: false`
3. **合理使用动画**: 大数据量时关闭动画提升性能
4. **优化样式**: 避免使用复杂的渐变和阴影效果

## 常见问题解决

### 节点重叠
```javascript
{
    nodeGap: 20,           // 增加节点间距
    layout: 'justify'       // 使用两端对齐布局
}
```

### 连接线过细
```javascript
{
    lineStyle: {
        width: 10,          // 设置最小宽度
        opacity: 0.8        // 增加透明度
    }
}
```

### 标签显示问题
```javascript
{
    label: {
        show: true,
        position: 'right',
        distance: 10,       // 增加标签距离
        fontSize: 12        // 调整字体大小
    }
}
```
