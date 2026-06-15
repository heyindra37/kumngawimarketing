"use client";

interface RowData {
  name: string;
  count: number;
  percentage: number;
}

interface Props {
  data: RowData[];
  totalPatients: number;
  onExportCSV: () => void;
}

export default function RekapTable({ data, totalPatients, onExportCSV }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800">
          Rekap Detail
          <span className="ml-2 text-sm font-normal text-gray-500">
            Total: {totalPatients} pasien
          </span>
        </h3>
        <button
          onClick={onExportCSV}
          className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition-colors"
        >
          Export CSV
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Sumber Informasi</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Jumlah</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Persentase</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((row) => (
              <tr key={row.name} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-800">{row.name}</td>
                <td className="px-4 py-3 text-center font-semibold text-blue-600">{row.count}</td>
                <td className="px-4 py-3 text-center text-gray-600">
                  {totalPatients > 0 ? row.percentage.toFixed(1) + "%" : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
