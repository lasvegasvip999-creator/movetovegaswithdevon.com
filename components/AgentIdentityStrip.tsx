import { agent } from '@/lib/agent';

export default function AgentIdentityStrip() {
  return (
    <div className="flex flex-col gap-x-4 gap-y-1 text-[13px] leading-relaxed text-ivory/70 sm:flex-row sm:flex-wrap sm:items-center">
      <span className="text-ivory/90">
        {agent.name} <span className="text-ivory/50">&middot;</span> {agent.title}
      </span>
      <span className="hidden sm:inline text-ivory/40">|</span>
      <span>{agent.brokerage}</span>
      <span className="hidden sm:inline text-ivory/40">|</span>
      <span>{agent.licenseLine}</span>
    </div>
  );
}
