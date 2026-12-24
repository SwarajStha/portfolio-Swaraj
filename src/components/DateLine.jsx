/** A date range, with a tag if it is still running. */
const DateLine = ({ dates }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
    <span className="text-gray-300">{dates.replace(" - ", " – ")}</span>
    {dates.endsWith("Present") && (
      <span className="rounded-full border border-green-400/40 bg-green-400/10 px-2.5 text-xs font-medium leading-5 text-green-300">
        Current
      </span>
    )}
  </div>
);

export default DateLine;
