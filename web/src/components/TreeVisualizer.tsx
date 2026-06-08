import { useEncodeStore } from '@/lib/store';
import { HuffNodeData } from '@/lib/huffCoder';
import { useMemo } from 'react';

interface TreeNode {
  x: number;
  y: number;
  data: HuffNodeData;
  left: TreeNode | null;
  right: TreeNode | null;
}

function layoutTree(node: HuffNodeData | null, depth: number, xOffset: number, xSpan: number): TreeNode | null {
  if (!node) return null;

  const left = layoutTree(node.left, depth + 1, xOffset - xSpan / 2, xSpan / 2);
  const right = layoutTree(node.right, depth + 1, xOffset + xSpan / 2, xSpan / 2);

  return {
    x: xOffset,
    y: depth,
    data: node,
    left,
    right,
  };
}

const NODE_RADIUS = 18;
const Y_SPACING = 60;
const X_BASE = 40;

function renderNode(node: TreeNode, svgWidth: number): React.ReactNode {
  const cx = svgWidth / 2 + node.x * X_BASE;
  const cy = 40 + node.y * Y_SPACING;

  const lines: React.ReactNode[] = [];
  const circles: React.ReactNode[] = [];

  if (node.left) {
    const lcx = svgWidth / 2 + node.left.x * X_BASE;
    const lcy = 40 + node.left.y * Y_SPACING;
    lines.push(
      <line
        key={`l-${cx}-${lcy}`}
        x1={cx}
        y1={cy + NODE_RADIUS}
        x2={lcx}
        y2={lcy - NODE_RADIUS}
        stroke="#2a2f3a"
        strokeWidth={1.5}
      />
    );
  }
  if (node.right) {
    const rcx = svgWidth / 2 + node.right.x * X_BASE;
    const rcy = 40 + node.right.y * Y_SPACING;
    lines.push(
      <line
        key={`r-${cx}-${rcy}`}
        x1={cx}
        y1={cy + NODE_RADIUS}
        x2={rcx}
        y2={rcy - NODE_RADIUS}
        stroke="#2a2f3a"
        strokeWidth={1.5}
      />
    );
  }

  const isNYT = node.data.isNYT;
  const hasChar = !!node.data.char;

  circles.push(
    <g key={`n-${cx}-${cy}`}>
      <circle
        cx={cx}
        cy={cy}
        r={NODE_RADIUS}
        fill={isNYT ? '#1a0a2e' : hasChar ? '#0a1a0e' : '#0d1117'}
        stroke={isNYT ? '#a855f7' : hasChar ? '#00ff88' : '#3f3f46'}
        strokeWidth={isNYT ? 2 : 1.5}
      />
      {hasChar && (
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#00ff88"
          fontSize={11}
          fontFamily="JetBrains Mono, monospace"
          fontWeight="bold"
        >
          {node.data.char === ' ' ? '␣' : node.data.char}
        </text>
      )}
      {isNYT && (
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#a855f7"
          fontSize={8}
          fontFamily="JetBrains Mono, monospace"
          fontWeight="bold"
        >
          NYT
        </text>
      )}
      <text
        x={cx}
        y={cy + (hasChar || isNYT ? 10 : 1)}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#71717a"
        fontSize={8}
        fontFamily="JetBrains Mono, monospace"
      >
        {node.data.weight}
      </text>
    </g>
  );

  const children = [];
  if (node.left) children.push(renderNode(node.left, svgWidth));
  if (node.right) children.push(renderNode(node.right, svgWidth));

  return (
    <>
      {lines}
      {circles}
      {children}
    </>
  );
}

function getTreeDepth(node: HuffNodeData | null): number {
  if (!node) return 0;
  return 1 + Math.max(getTreeDepth(node.left), getTreeDepth(node.right));
}

function getTreeWidth(node: HuffNodeData | null): number {
  if (!node) return 0;
  if (!node.left && !node.right) return 1;
  return getTreeWidth(node.left) + getTreeWidth(node.right);
}

export default function TreeVisualizer() {
  const { steps, selectedStep } = useEncodeStore();

  const snapshot = steps.length > 0 ? steps[selectedStep >= 0 ? selectedStep : steps.length - 1]?.treeSnapshot : null;

  const tree = useMemo(() => {
    if (!snapshot) return null;
    return layoutTree(snapshot, 0, 0, 200);
  }, [snapshot]);

  if (!tree || !snapshot) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
        编码后此处显示哈夫曼树
      </div>
    );
  }

  const depth = getTreeDepth(snapshot);
  const width = getTreeWidth(snapshot);
  const svgWidth = Math.max(400, width * X_BASE * 2 + 60);
  const svgHeight = depth * Y_SPACING + 80;

  return (
    <div className="space-y-3 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-zinc-400 tracking-wide uppercase">
          哈夫曼树
        </label>
        {steps.length > 1 && (
          <span className="text-xs text-zinc-600 font-mono">
            步骤 {selectedStep + 1}/{steps.length}
          </span>
        )}
      </div>
      <div className="flex-1 overflow-auto bg-[#0d1117] border border-zinc-800 rounded-lg">
        <svg width={svgWidth} height={svgHeight} className="block">
          {renderNode(tree, svgWidth)}
        </svg>
      </div>
      <div className="flex items-center gap-4 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full border border-[#00ff88] bg-[#0a1a0e]" />
          字符节点
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full border border-[#a855f7] bg-[#1a0a2e]" />
          NYT 节点
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full border border-zinc-600 bg-[#0d1117]" />
          内部节点
        </span>
      </div>
    </div>
  );
}
