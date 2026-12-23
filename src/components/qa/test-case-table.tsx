import { testCases } from "@/content/qa";

export function TestCaseTable() {
  return (
    <div role="region" aria-label="Test cases" tabIndex={0} className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[44rem] text-left text-base">
        <thead>
          <tr className="border-b border-line-strong">
            {["Test", "What I check", "Expected", "Result"].map((name) => (
              <th key={name} scope="col" className="py-3 pr-6 font-semibold">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {testCases.map((test) => (
            <tr key={test.id} className="border-b border-line align-top">
              <td className="whitespace-nowrap py-4 pr-6 tabular-nums text-body">{test.id}</td>
              <th scope="row" className="py-4 pr-6 font-semibold">
                {test.name}
              </th>
              <td className="py-4 pr-6 text-body">{test.expected}</td>
              <td className="py-4">{test.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
