## 1. 架构设计

```mermaid
flowchart TD
    "前端 React 应用" --> "HuffCoder 核心算法（内嵌）"
    "HuffCoder 核心算法（内嵌）" --> "编码结果状态管理"
    "编码结果状态管理" --> "逐步编码展示组件"
    "编码结果状态管理" --> "哈夫曼树可视化组件"
```

## 2. 技术说明

- 前端：React@18 + TypeScript + Tailwind CSS + Vite
- 初始化工具：vite-init
- 后端：无（纯前端，HuffCoder 算法直接在浏览器端运行）
- 数据库：无

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| / | 编码测试主页 |

## 4. 核心组件

| 组件 | 职责 |
|------|------|
| App | 主布局，左右分栏 |
| EncodeInput | 文本输入与操作按钮 |
| EncodeResult | 完整编码结果展示与统计 |
| StepTable | 逐步编码过程表格 |
| TreeVisualizer | 哈夫曼树 SVG 可视化 |

## 5. 状态管理

使用 Zustand 管理全局状态：
- `inputText`：用户输入的待编码文本
- `encodeSteps`：逐步编码结果数组，每项包含 { char, ascii, code, cumulative }
- `treeSnapshots`：每步编码后的哈夫曼树快照，用于树可视化
