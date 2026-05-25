// 哈夫曼树节点
class HuffNode {
  constructor(weight = 0, parent) {
    this.weight = weight   // 节点权重（出现次数）
    this.parent = parent   // 父节点引用
    this.right = this.left = null  // 左右子节点
  }

  // 递归获取从根节点到当前节点的路径编码（右子树为'1'，左子树为'0'）
  get path() {
    return this.parent ? this.parent.path + (this.parent.right === this ? '1' : '0') : ''
  }
}

// 自适应哈夫曼编码器
export default class HuffCoder {
  constructor(defaultCode) {
    // NYT（Not Yet Transmitted）节点：表示尚未出现过的字符，初始时也是根节点
    this._NYT = this._root = new HuffNode()
    this._dict = {}  // 字符到对应哈夫曼节点的映射字典
    // 默认编码方式：取字符的 ASCII 码，转为 8 位二进制字符串
    this.defaultCode = defaultCode || (c => c.charCodeAt().toString(2).padStart(8, '0'))
  }

  // 对单个字符进行自适应哈夫曼编码
  encode(c) {
    if (this._dict[c]) {
      // 字符已存在：直接输出其在哈夫曼树中的路径编码
      var code = this._dict[c].path
    } else {
      // 字符首次出现：
      // 1. 输出 NYT 节点的路径 + 字符的默认编码（如 ASCII 二进制）
      code = (this._NYT.path || '0') + this.defaultCode(c)
      // 2. 将当前 NYT 节点分裂：右子节点为新字符节点，左子节点为新的 NYT
      this._dict[c] = this._NYT.right = new HuffNode(0, this._NYT)
      this._NYT = this._NYT.left = new HuffNode(0, this._NYT)
    }
    // 更新哈夫曼树（增加权重并维持兄弟属性）
    this._updateTree(c)
    return code
  }

  // 更新哈夫曼树：沿路径向上增加权重，并在必要时交换节点以维持兄弟属性
  _updateTree(c) {
    for (let p = this._dict[c]; p; p.weight++, p = p.parent) {
      // 找到同权重中编号最大的节点（leader）
      let leader = this._leaderOfWeight(p.weight)
      // 如果 leader 不是 p 自身、p 的父节点或不存在，则交换两者以维持兄弟属性
      ![p, p.parent, undefined].includes(leader) && HuffCoder._swap(leader, p)
    }
  }

  // 按层序遍历（BFS）找到指定权重 w 的 leader 节点
  // 层序遍历保证了先访问到的同权重节点编号更大（位于更右侧）
  _leaderOfWeight(w) {
    for (let q = [this._root], p; p = q.shift(); p.left && q.push(p.right, p.left)) {
      if (p.weight === w) return p
    }
  }

  // 交换两个节点在树中的位置（交换父节点的子引用和各自的 parent 指针）
  static _swap(leader, p) {
    // 记录 p 的父节点的右子节点，用于判断 p 和 leader 是否为兄弟节点
    const temp = p.parent.right
    // 将 leader 的父节点的对应子指针指向 p
    leader.parent.right === leader ? leader.parent.right = p : leader.parent.left = p
    // 将 p 的父节点的对应子指针指向 leader（处理兄弟节点的特殊情况）
    temp === p ? p.parent.right = leader : p.parent.left = leader
    // 交换两者的 parent 引用
    leader.parent = [p.parent, p.parent = leader.parent][0]
  }
}
