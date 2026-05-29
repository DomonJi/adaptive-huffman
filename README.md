# Adaptive Huffman Coding

一个 JavaScript 实现的自适应哈夫曼编码算法库。

## 简介

自适应哈夫曼编码（Adaptive Huffman Coding）是一种动态压缩算法，它能够在编码过程中根据数据的统计特性实时更新编码表，无需预先知道数据的频率分布。相比静态哈夫曼编码，自适应哈夫曼编码更加灵活，适用于实时数据流或事先不了解数据特征的压缩场景。

本库实现了 FGK（Fallers-Golomb-Kleberg）自适应哈夫曼算法，支持字符的增量编码和解码。

## 特性

- 实时动态编码，无需预先统计字符频率
- 纯 JavaScript 实现，无外部依赖
- 支持自定义字符编码方式
- 完整的测试覆盖
- ES6 模块化设计

## 安装

```bash
npm install
```

## 构建

```bash
npm run build
```

构建完成后，编译后的代码将输出到 `dist/` 目录。

## 测试

```bash
npm test
```

## 使用方法

### 基本用法

```javascript
import HuffCoder from './dist/AdaptiveHuff'

const huffcoder = new HuffCoder()

// 第一次编码新符号时，输出前缀码 + 原始编码
huffcoder.encode('a') // 001100001
// 注意：开头的 '0' 表示这是一个新符号，尚未传输

// 同一符号再次出现时，只需输出已有的编码
huffcoder.encode('a') // 1

huffcoder.encode('d') // 001100100
huffcoder.encode('c') // 001100011

// 同一符号再次出现
huffcoder.encode('c') // 001
```

### 自定义编码方式

可以通过构造函数传入自定义的字符编码函数：

```javascript
const huffcoder = new HuffCoder((char) => {
  // 使用 ASCII 码的 8 位二进制表示
  return char.charCodeAt(0).toString(2).padStart(8, '0')
})
```

### 完整示例

```javascript
import HuffCoder from './dist/AdaptiveHuff'

function compress(text) {
  const huffcoder = new HuffCoder()
  let result = ''
  
  for (const char of text) {
    result += huffcoder.encode(char)
  }
  
  return result
}

const originalText = 'abacabadabacabae'
const compressed = compress(originalText)

console.log(`原始长度: ${originalText.length * 8} bits`)
console.log(`压缩后: ${compressed.length} bits`)
console.log(`压缩比: ${(compressed.length / (originalText.length * 8) * 100).toFixed(2)}%`)
```

## API 参考

### `new HuffCoder([defaultCode])`

创建一个新的哈夫曼编码器实例。

**参数：**
- `defaultCode` (可选): 函数，接受一个字符参数，返回该字符的二进制字符串表示。默认为 8 位 ASCII 编码。

### `huffcoder.encode(char)`

对单个字符进行自适应哈夫曼编码。

**参数：**
- `char`: 要编码的字符（字符串）

**返回：**
- 返回该字符的二进制编码字符串

**说明：**
- 首次遇到新字符时，返回值包含一个前缀位 '0' 表示新符号，后面跟字符的原始编码
- 再次遇到已编码的字符时，直接返回其哈夫曼编码

## 算法原理

### 自适应哈夫曼编码

传统的静态哈夫曼编码需要两遍扫描：第一遍统计字符频率，第二遍进行编码。而自适应哈夫曼编码只需一遍扫描，在编码过程中动态更新编码树。

本实现采用 FGK 算法，核心思想是：

1. **NYT 节点**：特殊节点，表示"Not Yet Transmitted"，代表尚未出现的符号
2. **权重更新**：每编码一个字符，其在树中的权重增加 1
3. **节点交换**：为保持树的平衡，当某个节点的权重增加后，需要与相同权重的"领袖节点"交换位置

### 编码过程

1. 检查字符是否已在编码树中
2. 如果存在，输出该字符的路径编码
3. 如果不存在，输出 NYT 节点的路径 + 字符的原始编码，然后将新字符加入树中
4. 更新树中所有相关节点的权重

## 项目结构

```
adaptive-huffman/
├── src/
│   ├── AdaptiveHuff.js    # 核心算法实现
│   └── index.js           # 入口文件
├── dist/                   # 编译后的代码
├── test/
│   └── AdaptiveHuff.test.js # 测试文件
├── static/
│   ├── input.txt          # 测试输入文件
│   └── output.txt         # 测试输出文件
├── package.json
├── .babelrc               # Babel 配置
└── README.md
```

## 依赖

- **开发依赖：**
  - babel-cli
  - babel-core
  - babel-polyfill
  - babel-preset-env
  - mocha
  - power-assert

## 许可证

MIT License
