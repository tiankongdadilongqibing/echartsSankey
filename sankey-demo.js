// ECharts桑基图详细演示
let basicChart, advancedChart, dynamicChart;

// 页面加载完成后初始化图表
document.addEventListener('DOMContentLoaded', function() {
    initBasicSankey();
    initAdvancedSankey();
    initDynamicSankey();
    
    // 绑定控制器的值更新事件
    document.getElementById('nodeCount').addEventListener('input', function() {
        document.getElementById('nodeCountValue').textContent = this.value;
    });
});

// 1. 基础桑基图
function initBasicSankey() {
    basicChart = echarts.init(document.getElementById('basicSankey'));
    
    const option = {
        title: {
            text: '基础桑基图',
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            triggerOn: 'mousemove'
        },
        series: [{
            type: 'sankey',
            layout: 'none',
            data: generateBasicNodes(5),
            links: generateBasicLinks(5),
            emphasis: {
                focus: 'adjacency'
            },
            lineStyle: {
                color: 'source',
                curveness: 0.5
            }
        }]
    };
    
    basicChart.setOption(option);
}

// 生成基础节点数据
function generateBasicNodes(count) {
    const nodes = [];
    for (let i = 0; i < count; i++) {
        nodes.push({
            name: String.fromCharCode(65 + i),
            value: Math.floor(Math.random() * 100) + 50
        });
    }
    return nodes;
}

// 生成基础连接线数据
function generateBasicLinks(count) {
    const links = [];
    for (let i = 0; i < count - 1; i++) {
        links.push({
            source: String.fromCharCode(65 + i),
            target: String.fromCharCode(66 + i),
            value: Math.floor(Math.random() * 50) + 20
        });
    }
    return links;
}

// 更新基础桑基图
function updateBasicSankey() {
    const nodeCount = parseInt(document.getElementById('nodeCount').value);
    const option = basicChart.getOption();
    option.series[0].data = generateBasicNodes(nodeCount);
    option.series[0].links = generateBasicLinks(nodeCount);
    basicChart.setOption(option);
}

// 2. 高级配置桑基图
function initAdvancedSankey() {
    advancedChart = echarts.init(document.getElementById('advancedSankey'));
    
    const option = {
        title: {
            text: '高级配置桑基图',
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            triggerOn: 'mousemove'
        },
        series: [{
            type: 'sankey',
            layout: 'none',
            data: [
                { name: '原材料', itemStyle: { color: '#ff6b6b' } },
                { name: '生产工厂', itemStyle: { color: '#4ecdc4' } },
                { name: '仓库', itemStyle: { color: '#45b7d1' } },
                { name: '运输车', itemStyle: { color: '#96ceb4' } },
                { name: '零售店', itemStyle: { color: '#feca57' } },
                { name: '消费者', itemStyle: { color: '#ff9ff3' } }
            ],
            links: [
                { source: '原材料', target: '生产工厂', value: 100 },
                { source: '生产工厂', target: '仓库', value: 80 },
                { source: '生产工厂', target: '运输车', value: 20 },
                { source: '仓库', target: '运输车', value: 60 },
                { source: '运输车', target: '零售店', value: 70 },
                { source: '零售店', target: '消费者', value: 65 }
            ],
            emphasis: {
                focus: 'adjacency'
            },
            lineStyle: {
                color: 'gradient',
                curveness: 0.5,
                opacity: 0.6
            }
        }]
    };
    
    advancedChart.setOption(option);
}

// 更新高级桑基图样式
function updateAdvancedSankey() {
    const colorMode = document.getElementById('nodeColor').value;
    const option = advancedChart.getOption();
    
    if (colorMode === 'gradient') {
        option.series[0].lineStyle.color = 'gradient';
        option.series[0].lineStyle.opacity = 0.8;
    } else if (colorMode === 'custom') {
        option.series[0].lineStyle.color = 'source';
        option.series[0].lineStyle.opacity = 0.4;
    } else {
        option.series[0].lineStyle.color = 'source';
        option.series[0].lineStyle.opacity = 0.6;
    }
    
    advancedChart.setOption(option);
}

// 3. 动态数据桑基图
function initDynamicSankey() {
    dynamicChart = echarts.init(document.getElementById('dynamicSankey'));
    
    const option = {
        title: {
            text: '动态数据桑基图',
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            triggerOn: 'mousemove'
        },
        series: [{
            type: 'sankey',
            layout: 'none',
            data: [
                { name: '开始', itemStyle: { color: '#ff6b6b' } },
                { name: '处理1', itemStyle: { color: '#4ecdc4' } },
                { name: '处理2', itemStyle: { color: '#45b7d1' } },
                { name: '结束', itemStyle: { color: '#96ceb4' } }
            ],
            links: [
                { source: '开始', target: '处理1', value: 50 },
                { source: '开始', target: '处理2', value: 30 },
                { source: '处理1', target: '结束', value: 40 },
                { source: '处理2', target: '结束', value: 25 }
            ],
            emphasis: {
                focus: 'adjacency'
            },
            lineStyle: {
                color: 'source',
                curveness: 0.5
            }
        }]
    };
    
    dynamicChart.setOption(option);
}

// 添加随机节点
function addRandomNode() {
    const option = dynamicChart.getOption();
    const nodes = option.series[0].data;
    const links = option.series[0].links;
    
    const nodeNames = ['节点A', '节点B', '节点C', '节点D', '节点E', '节点F'];
    const usedNames = nodes.map(node => node.name);
    const availableNames = nodeNames.filter(name => !usedNames.includes(name));
    
    if (availableNames.length === 0) {
        alert('无法添加更多节点');
        return;
    }
    
    const newNodeName = availableNames[Math.floor(Math.random() * availableNames.length)];
    const newNodeColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    nodes.push({
        name: newNodeName,
        itemStyle: { color: newNodeColor }
    });
    
    const randomSource = nodes[Math.floor(Math.random() * (nodes.length - 1))].name;
    const randomTarget = nodes[Math.floor(Math.random() * (nodes.length - 1))].name;
    
    if (randomSource !== randomTarget) {
        links.push({
            source: randomSource,
            target: randomTarget,
            value: Math.floor(Math.random() * 30) + 10
        });
    }
    
    dynamicChart.setOption(option);
}

// 更新随机数据
function updateRandomData() {
    const option = dynamicChart.getOption();
    const links = option.series[0].links;
    
    links.forEach(link => {
        link.value = Math.floor(Math.random() * 50) + 10;
    });
    
    dynamicChart.setOption(option);
}

// 窗口大小改变时重新调整图表大小
window.addEventListener('resize', function() {
    if (basicChart) basicChart.resize();
    if (advancedChart) advancedChart.resize();
    if (dynamicChart) dynamicChart.resize();
});
