export default function ValuesTable({ values = [] }) {
  if (!values.length) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Mục này không có tham số/giá trị bổ sung.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
          <tr>
            <th className="w-1/3 px-4 py-3">Tên / Giá trị</th>
            <th className="px-4 py-3">Mô tả</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {values.map((value, index) => (
            <tr key={`${value.name}-${index}`} className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
              <td className="px-4 py-3">
                <code className="font-mono text-[13px] font-semibold text-indigo-700 dark:text-indigo-300">
                  {value.name}
                </code>
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{value.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
