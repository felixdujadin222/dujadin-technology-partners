import {
  Activity,
  BookOpen,
  CheckCircle2,
  FileSearch,
  PlayCircle,
  UserCheck,
} from 'lucide-react';

const LOOP_STEPS = [
  {
    step: '1',
    title: 'Detect',
    description:
      'AI continuously watches logs, network traffic, and system health to spot unusual activity or emerging risks early.',
    actor: 'AI',
    icon: Activity,
  },
  {
    step: '2',
    title: 'Propose',
    description:
      'It groups related signals and drafts a clear, plain-language recommendation with expected impact.',
    actor: 'AI',
    icon: FileSearch,
  },
  {
    step: '3',
    title: 'Review by an engineer',
    description:
      'A Dujadin engineer verifies the context, checks for false positives, and confirms the safest fix.',
    actor: 'Engineer',
    icon: UserCheck,
  },
  {
    step: '4',
    title: 'Approve by you',
    description:
      'You review the recommendation and give explicit sign-off before any change touches your systems.',
    actor: 'You',
    icon: CheckCircle2,
  },
  {
    step: '5',
    title: 'Implement',
    description:
      'The approved change is applied cleanly during an agreed window, with minimal disruption to your team.',
    actor: 'Engineer',
    icon: PlayCircle,
  },
  {
    step: '6',
    title: 'Record and learn',
    description:
      'Every action is logged for your audit trail, and our internal playbook improves for next time.',
    actor: 'Shared Record',
    icon: BookOpen,
  },
];

export function ApprovalLoop() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {LOOP_STEPS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.step}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A1628] text-sm font-bold text-[#2DD4BF]">
                {item.step}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {item.actor}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2.5">
              <Icon className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
              <h3 className="text-lg font-bold text-[#0A1628]">{item.title}</h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
