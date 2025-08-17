// ECharts桑基图示例数据集合

// 1. 能源流向桑基图数据
export const energyFlowData = {
    data: [
        { name: '煤炭', itemStyle: { color: '#8B4513' } },
        { name: '石油', itemStyle: { color: '#000000' } },
        { name: '天然气', itemStyle: { color: '#00CED1' } },
        { name: '发电', itemStyle: { color: '#FF6347' } },
        { name: '工业', itemStyle: { color: '#32CD32' } },
        { name: '交通', itemStyle: { color: '#FF69B4' } },
        { name: '建筑', itemStyle: { color: '#9370DB' } }
    ],
    links: [
        { source: '煤炭', target: '发电', value: 40 },
        { source: '石油', target: '发电', value: 20 },
        { source: '天然气', target: '发电', value: 25 },
        { source: '发电', target: '工业', value: 35 },
        { source: '发电', target: '交通', value: 25 },
        { source: '发电', target: '建筑', value: 20 },
        { source: '石油', target: '交通', value: 30 }
    ]
};

// 2. 人口迁移桑基图数据
export const populationMigrationData = {
    data: [
        { name: '北京', itemStyle: { color: '#FF6B6B' } },
        { name: '上海', itemStyle: { color: '#4ECDC4' } },
        { name: '广州', itemStyle: { color: '#45B7D1' } },
        { name: '河南', itemStyle: { color: '#00D2D3' } },
        { name: '四川', itemStyle: { color: '#FF9F43' } },
        { name: '湖南', itemStyle: { color: '#10AC84' } }
    ],
    links: [
        { source: '河南', target: '北京', value: 150 },
        { source: '河南', target: '上海', value: 80 },
        { source: '河南', target: '广州', value: 60 },
        { source: '四川', target: '北京', value: 100 },
        { source: '四川', target: '上海', value: 70 },
        { source: '湖南', target: '广州', value: 120 }
    ]
};

// 3. 动态生成随机数据的函数
export function generateRandomSankeyData(nodeCount = 6, linkCount = 8) {
    const nodes = [];
    const links = [];
    const colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57',
        '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43'
    ];
    
    // 生成节点
    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            name: `节点${String.fromCharCode(65 + i)}`,
            value: Math.floor(Math.random() * 100) + 50,
            itemStyle: {
                color: colors[i % colors.length]
            }
        });
    }
    
    // 生成连接线
    for (let i = 0; i < linkCount; i++) {
        const sourceIndex = Math.floor(Math.random() * nodeCount);
        let targetIndex = Math.floor(Math.random() * nodeCount);
        
        while (targetIndex === sourceIndex) {
            targetIndex = Math.floor(Math.random() * nodeCount);
        }
        
        links.push({
            source: nodes[sourceIndex].name,
            target: nodes[targetIndex].name,
            value: Math.floor(Math.random() * 50) + 10
        });
    }
    
    return { data: nodes, links: links };
}

// 4. 桑基图配置模板
export const sankeyConfigTemplates = {
    basic: {
        layout: 'none',
        orient: 'horizontal',
        nodeWidth: 20,
        nodeGap: 8,
        nodeAlign: 'justify',
        draggable: false
    },
    
    interactive: {
        layout: 'none',
        orient: 'horizontal',
        nodeWidth: 20,
        nodeGap: 8,
        nodeAlign: 'justify',
        draggable: true,
        focusNodeAdjacency: true
    },
    
    beautiful: {
        layout: 'none',
        orient: 'horizontal',
        nodeWidth: 25,
        nodeGap: 12,
        nodeAlign: 'justify',
        lineStyle: {
            color: 'gradient',
            curveness: 0.5,
            opacity: 0.7
        }
    }
};
