export interface HuffNodeData {
  weight: number;
  char?: string;
  isNYT: boolean;
  left: HuffNodeData | null;
  right: HuffNodeData | null;
}

class HuffNode {
  weight: number;
  parent: HuffNode | null;
  left: HuffNode | null;
  right: HuffNode | null;
  char: string | null;

  constructor(weight = 0, parent?: HuffNode, char: string | null = null) {
    this.weight = weight;
    this.parent = parent ?? null;
    this.left = null;
    this.right = null;
    this.char = char;
  }

  get path(): string {
    if (!this.parent) return '';
    return this.parent.path + (this.parent.right === this ? '1' : '0');
  }

  toJSON(): HuffNodeData {
    return {
      weight: this.weight,
      char: this.char ?? undefined,
      isNYT: this === (this as any)._coder?._NYT,
      left: this.left ? this.left.toJSON() : null,
      right: this.right ? this.right.toJSON() : null,
    };
  }
}

export interface EncodeStep {
  char: string;
  ascii: number;
  code: string;
  cumulative: string;
  isNew: boolean;
  treeSnapshot: HuffNodeData;
}

export default class HuffCoder {
  _NYT: HuffNode;
  _root: HuffNode;
  _dict: Record<string, HuffNode>;
  defaultCode: (c: string) => string;

  constructor(defaultCode?: (c: string) => string) {
    this._NYT = this._root = new HuffNode();
    this._dict = {};
    this.defaultCode =
      defaultCode ||
      ((c: string) =>
        Array.from({ length: 8 }, () => '0').join('') +
        c.charCodeAt(0).toString(2)
      )
        .bind(this);
    this.defaultCode =
      defaultCode ||
      ((c: string) => {
        const bin = c.charCodeAt(0).toString(2);
        return bin.padStart(8, '0');
      });
  }

  encode(c: string): string {
    let code: string;
    let isNew = false;
    if (this._dict[c]) {
      code = this._dict[c].path;
    } else {
      code = (this._NYT.path || '0') + this.defaultCode(c);
      isNew = true;
      this._dict[c] = this._NYT.right = new HuffNode(0, this._NYT, c);
      this._NYT.left = new HuffNode(0, this._NYT);
      this._NYT = this._NYT.left;
    }
    this._updateTree(c);
    return code;
  }

  _updateTree(c: string) {
    for (
      let p = this._dict[c];
      p;
      p.weight++, p = p.parent!
    ) {
      const leader = this._leaderOfWeight(p.weight);
      if (
        leader &&
        ![p, p.parent, undefined].includes(leader as any)
      ) {
        HuffCoder._swap(leader, p);
      }
    }
  }

  _leaderOfWeight(w: number): HuffNode | undefined {
    const q: HuffNode[] = [this._root];
    while (q.length > 0) {
      const p = q.shift()!;
      if (p.weight === w) return p;
      if (p.left) {
        q.push(p.right!);
        q.push(p.left);
      }
    }
    return undefined;
  }

  static _swap(leader: HuffNode, p: HuffNode) {
    const temp = p.parent!.right;
    if (leader.parent!.right === leader) {
      leader.parent!.right = p;
    } else {
      leader.parent!.left = p;
    }
    if (temp === p) {
      p.parent!.right = leader;
    } else {
      p.parent!.left = leader;
    }
    leader.parent = [p.parent, (p.parent = leader.parent)][0];
  }

  getTreeSnapshot(): HuffNodeData {
    const markNYT = (node: HuffNode | null, nyt: HuffNode): HuffNodeData | null => {
      if (!node) return null;
      return {
        weight: node.weight,
        char: node.char ?? undefined,
        isNYT: node === nyt,
        left: markNYT(node.left, nyt),
        right: markNYT(node.right, nyt),
      };
    };
    return markNYT(this._root, this._NYT)!;
  }
}

export function encodeString(input: string): EncodeStep[] {
  const coder = new HuffCoder();
  const steps: EncodeStep[] = [];
  let cumulative = '';

  for (const c of input) {
    const isNew = !coder._dict[c];
    const code = coder.encode(c);
    cumulative += code;
    steps.push({
      char: c,
      ascii: c.charCodeAt(0),
      code,
      cumulative,
      isNew,
      treeSnapshot: coder.getTreeSnapshot(),
    });
  }

  return steps;
}
