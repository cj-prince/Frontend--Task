import { ArrowRight } from "lucide-react";
type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  onAnalyze: () => void;
  appendedTexts: string[];
  showAppend: boolean;
};

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onAnalyze,
  appendedTexts,
  showAppend,
}: Props) {
  return (
    <div className="w-full max-w-[972px] mx-auto space-y-4">
      <div className="flex items-center gap-1 rounded-2xl border border-violet-90 bg-white shadow-[0_1px_4px_0_rgba(79,86,107,0.08)]">
        <div className="flex-1 flex flex-col items-end gap-1 p-1">
          <div className="flex items-start gap-2.5 self-stretch px-[17px] py-3">
            <input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onSubmit();
                }
              }}
              type="text"
              placeholder="Ask anything"
              className="flex-1 text-base leading-6 text-violet-40 placeholder:text-violet-40 bg-transparent border-none outline-none"
            />
          </div>

          <div className="flex justify-between items-end self-stretch px-[17px] pb-3">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 px-1.5 py-px rounded bg-indigo-90">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M5 10C5 8.61111 5.48611 7.43056 6.45833 6.45833C7.43056 5.48611 8.61111 5 10 5C8.61111 5 7.43056 4.51389 6.45833 3.54167C5.48611 2.56944 5 1.38889 5 0C5 1.38889 4.51389 2.56944 3.54167 3.54167C2.56944 4.51389 1.38889 5 0 5C1.38889 5 2.56944 5.48611 3.54167 6.45833C4.51389 7.43056 5 8.61111 5 10Z"
                    fill="#625AFA"
                  />
                </svg>
                <span className="text-indigo-base font-medium text-xs">
                  Beta
                </span>
              </div>

              <span className="text-violet-40 font-medium text-sm">
                Conversational Analytics
              </span>
            </div>

        <button
          onClick={onAnalyze}
          className="px-3 py-1 rounded border border-indigo-80 bg-indigo-100"
        >
          <span className="text-white font-medium text-base">
            Analyze
          </span>
        </button>
          </div>
        </div>
      </div>

    {showAppend && appendedTexts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appendedTexts.map((text, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl border border-border-light px-4 py-3 bg-white shadow-sm"
            >
              <span className="text-violet-40 text-sm leading-6">
                {text}
              </span>

              <ArrowRight
                size={16}
                className="text-violet-40"
              />
            </div>
          ))}
        </div>
      )}
      
    </div>
  );
}
