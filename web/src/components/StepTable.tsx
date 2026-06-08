import { useEncodeStore } from '@/lib/store';

export default function StepTable() {
  const { steps, selectedStep, selectStep } = useEncodeStore();

  if (steps.length === 0) return null;

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-400 tracking-wide uppercase">
        逐步编码过程
      </label>
      <div className="overflow-x-auto rounded-lg border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#0d1117] text-zinc-500 text-xs uppercase tracking-wider">
              <th className="px-3 py-2.5 text-left font-medium">#</th>
              <th className="px-3 py-2.5 text-left font-medium">字符</th>
              <th className="px-3 py-2.5 text-left font-medium">ASCII</th>
              <th className="px-3 py-2.5 text-left font-medium">类型</th>
              <th className="px-3 py-2.5 text-left font-medium">编码输出</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((step, i) => (
              <tr
                key={i}
                onClick={() => selectStep(i)}
                className={`cursor-pointer border-t border-zinc-800/50 transition-colors ${
                  selectedStep === i
                    ? 'bg-[#00ff88]/5 border-l-2 border-l-[#00ff88]'
                    : 'hover:bg-zinc-800/30'
                }`}
              >
                <td className="px-3 py-2 text-zinc-500 font-mono">{i + 1}</td>
                <td className="px-3 py-2 text-zinc-100 font-mono font-bold">
                  {step.char === ' ' ? '␣' : step.char}
                </td>
                <td className="px-3 py-2 text-zinc-400 font-mono">{step.ascii}</td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      step.isNew
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20'
                    }`}
                  >
                    {step.isNew ? '新字符' : '已存在'}
                  </span>
                </td>
                <td className="px-3 py-2 text-[#00ff88] font-mono text-xs">{step.code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
