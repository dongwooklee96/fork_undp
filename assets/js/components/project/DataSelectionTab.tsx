import React from "react";

interface DataSelectionTabProps {
  selectedColumns: string[];
  targetColumn: string;
  onColumnToggle: (columnName: string) => void;
  onTargetColumnChange: (targetColumn: string) => void;
  availableColumns: any[];
  dataQualityStats: any;
}

const DataSelectionTab: React.FC<DataSelectionTabProps> = ({
  selectedColumns,
  targetColumn,
  onColumnToggle,
  onTargetColumnChange,
  availableColumns,
  dataQualityStats
}) => {
  const getColumnTypeColor = (type: string) => {
    switch (type) {
      case "text":
        return "bg-blue-100 text-blue-700";
      case "numeric":
        return "bg-green-100 text-green-700";
      case "categorical":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* 데이터 품질 요약 */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">📋 데이터 품질 요약</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {dataQualityStats.totalRows.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">총 데이터 행</div>
          </div>
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {(dataQualityStats.completenessScore * 100).toFixed(0)}%
            </div>
            <div className="text-sm text-gray-500">데이터 완전성</div>
          </div>
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {dataQualityStats.duplicates}
            </div>
            <div className="text-sm text-gray-500">중복 데이터</div>
          </div>
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {dataQualityStats.outliers}
            </div>
            <div className="text-sm text-gray-500">이상값</div>
          </div>
        </div>
      </div>

      {/* 컬럼 선택 테이블 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">🎯 학습 데이터 컬럼 선택</h3>
          <div className="text-sm text-gray-600">
            선택된 컬럼: <span className="font-semibold text-blue-600">{selectedColumns.length}</span>개
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">선택</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">컬럼명</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">타입</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">설명</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">결측값</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">고유값</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">샘플 값</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {availableColumns.map((column) => (
                <tr
                  key={column.name}
                  className={`hover:bg-gray-50 cursor-pointer ${
                    selectedColumns.includes(column.name) ? "bg-blue-50" : ""
                  }`}
                  onClick={() => onColumnToggle(column.name)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedColumns.includes(column.name)}
                      onChange={() => {}}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{column.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getColumnTypeColor(column.type)}`}>
                      {column.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={column.description}>
                      {column.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      column.nullCount === 0 ? "bg-green-100 text-green-800" :
                      column.nullCount < 100 ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800"
                    }`}>
                      {column.nullCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {column.uniqueValues.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-700 font-mono max-w-xs truncate">
                      {column.sampleValues.slice(0, 2).map((val: any) =>
                        typeof val === "string" ? `"${val}"` : val
                      ).join(", ")}...
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 타겟 변수 선택 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">🎯 예측 타겟 변수 선택</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { value: "ClimateMitigation", label: "기후완화 마커", desc: "카테고리 (0, 1, 2) - 분류 분석에 적합" },
            { value: "ClimateAdaptation", label: "기후적응 마커", desc: "카테고리 (0, 1, 2) - 분류 분석에 적합" },
            { value: "USD_Commitment", label: "약정액 (USD)", desc: "연속형 수치 - 회귀 분석에 적합" }
          ].map((target) => (
            <div
              key={target.value}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                targetColumn === target.value ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => onTargetColumnChange(target.value)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold">{target.label}</h4>
                <input
                  type="radio"
                  name="target"
                  checked={targetColumn === target.value}
                  onChange={() => {}}
                  className="w-4 h-4 text-green-600"
                />
              </div>
              <p className="text-sm text-gray-600">{target.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataSelectionTab;