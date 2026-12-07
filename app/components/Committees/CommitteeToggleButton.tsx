import type { MouseEvent } from "react";

type CommitteeList = "technicalcommittees" | "operationalcommittees";

interface IProps {
  commmitteList: CommitteeList;
  handleChange: (
    event: MouseEvent<HTMLElement>,
    newCommmitteList: CommitteeList,
  ) => void;
}

const OPTIONS: { value: CommitteeList; label: string }[] = [
  { value: "technicalcommittees", label: "Technical Committees" },
  { value: "operationalcommittees", label: "Operational Committees" },
];

// Plain Tailwind version of the MUI ToggleButtonGroup that used to be here
// (MUI + Emotion were loaded on the home page just for this control).
// The font stack is the one MUI rendered, so the control looks exactly the same.
const BUTTON_FONT = { fontFamily: "Roboto, Helvetica, Arial, sans-serif" };

const CommitteeToggleButton = ({ commmitteList, handleChange }: IProps) => {
  return (
    <div className="flex justify-center w-full my-2">
      <div
        role="group"
        aria-label="Committee Category Toggle"
        className="flex w-full max-w-[460px] items-center justify-between rounded-[30px] bg-[#EAEDF6] p-[5px]"
      >
        {OPTIONS.map(({ value, label }) => {
          const selected = value === commmitteList;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={(event) => {
                if (!selected) handleChange(event, value);
              }}
              style={BUTTON_FONT}
              className={`flex-1 cursor-pointer select-none rounded-[24px] px-[20px] py-[10px] text-[14px] leading-[1.75] tracking-[0.02857em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A10A5] ${
                selected
                  ? "bg-white font-bold text-[#5A10A5] shadow-[0_2px_8px_rgba(90,16,165,0.12)]"
                  : "font-semibold text-[#5C6B89] hover:bg-black/[0.04]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CommitteeToggleButton;
