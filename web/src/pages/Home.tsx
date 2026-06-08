import EncodeInput from '@/components/EncodeInput';
import EncodeResult from '@/components/EncodeResult';
import StepTable from '@/components/StepTable';
import TreeVisualizer from '@/components/TreeVisualizer';
import { Binary } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-zinc-100">
      <header className="border-b border-zinc-800/50 bg-[#0a0e17]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <Binary className="text-[#00ff88]" size={24} />
          <h1 className="text-lg font-semibold tracking-tight">
            Adaptive Huffman Coding
          </h1>
          <span className="text-xs text-zinc-600 font-mono ml-2">在线测试工具</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-[#0f1320] border border-zinc-800/50 rounded-xl p-5 space-y-5">
              <EncodeInput />
              <EncodeResult />
            </div>
            <StepTable />
          </div>
          <div className="bg-[#0f1320] border border-zinc-800/50 rounded-xl p-5 min-h-[500px]">
            <TreeVisualizer />
          </div>
        </div>
      </main>
    </div>
  );
}
