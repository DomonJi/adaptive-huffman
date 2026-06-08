import { useEncodeStore } from '@/lib/store';
import { Play, RotateCcw } from 'lucide-react';

export default function EncodeInput() {
  const { inputText, setInputText, encode, clear } = useEncodeStore();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      encode();
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-400 tracking-wide uppercase">
        输入文本
      </label>
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="输入待编码的字符串，如 aabbc..."
        rows={3}
        className="w-full bg-[#0d1117] border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 font-mono text-sm placeholder-zinc-600 focus:outline-none focus:border-[#00ff88]/50 focus:ring-1 focus:ring-[#00ff88]/30 transition-all resize-none"
      />
      <div className="flex gap-2">
        <button
          onClick={encode}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#00ff88]/10 border border-[#00ff88]/40 text-[#00ff88] rounded-lg text-sm font-medium hover:bg-[#00ff88]/20 hover:shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all"
        >
          <Play size={14} />
          编码
        </button>
        <button
          onClick={clear}
          className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800/50 border border-zinc-700 text-zinc-400 rounded-lg text-sm font-medium hover:bg-zinc-700/50 hover:text-zinc-300 transition-all"
        >
          <RotateCcw size={14} />
          清空
        </button>
      </div>
    </div>
  );
}
