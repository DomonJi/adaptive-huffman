import { useEncodeStore } from '@/lib/store';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function EncodeResult() {
  const { steps } = useEncodeStore();
  const [copied, setCopied] = useState(false);

  if (steps.length === 0) return null;

  const fullCode = steps[steps.length - 1].cumulative;
  const originalBits = steps.length * 8;
  const encodedBits = fullCode.length;
  const ratio = ((1 - encodedBits / originalBits) * 100).toFixed(1);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-400 tracking-wide uppercase">
        编码结果
      </label>
      <div className="relative bg-[#0d1117] border border-zinc-800 rounded-lg p-4">
        <code className="text-[#00ff88] text-xs font-mono break-all leading-relaxed block pr-10">
          {fullCode}
        </code>
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-1.5 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          {copied ? <Check size={14} className="text-[#00ff88]" /> : <Copy size={14} />}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[#0d1117] border border-zinc-800 rounded-lg px-3 py-2 text-center">
          <div className="text-xs text-zinc-500 mb-1">原始大小</div>
          <div className="text-sm font-mono text-zinc-300">{originalBits} bits</div>
        </div>
        <div className="bg-[#0d1117] border border-zinc-800 rounded-lg px-3 py-2 text-center">
          <div className="text-xs text-zinc-500 mb-1">编码后大小</div>
          <div className="text-sm font-mono text-[#00ff88]">{encodedBits} bits</div>
        </div>
        <div className="bg-[#0d1117] border border-zinc-800 rounded-lg px-3 py-2 text-center">
          <div className="text-xs text-zinc-500 mb-1">压缩率</div>
          <div className={`text-sm font-mono ${parseFloat(ratio) > 0 ? 'text-[#00ff88]' : 'text-red-400'}`}>
            {ratio}%
          </div>
        </div>
      </div>
    </div>
  );
}
