import React from "react";

interface ModelConfigTabProps {
  selectedModel: string;
  modelTypeFilter: string;
  trainingConfig: any;
  onModelSelect: (modelId: string) => void;
  onModelTypeFilterChange: (filter: string) => void;
  onTrainingConfigChange: (config: any) => void;
  mlModels: any[];
}

const ModelConfigTab: React.FC<ModelConfigTabProps> = ({
  selectedModel,
  modelTypeFilter,
  trainingConfig,
  onModelSelect,
  onModelTypeFilterChange,
  onTrainingConfigChange,
  mlModels
}) => {
  return (
    <div className="space-y-6">
      {/* 모델 유형 필터 */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex flex-wrap gap-2">
          {["all", "classification", "regression", "clustering", "anomaly"].map((filter) => (
            <button
              key={filter}
              onClick={() => onModelTypeFilterChange(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                modelTypeFilter === filter
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {filter === "all" ? "전체" : 
               filter === "classification" ? "분류" :
               filter === "regression" ? "회귀" :
               filter === "clustering" ? "클러스터링" : "이상탐지"}
            </button>
          ))}
        </div>
      </div>

      {/* 머신러닝 모델 선택 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">🤖 머신러닝 모델 선택</h3>
        <div className="grid grid-cols-1 gap-4">
          {mlModels
            .filter(model => modelTypeFilter === "all" || model.type === modelTypeFilter)
            .map((model) => (
              <div
                key={model.id}
                className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                  selectedModel === model.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => onModelSelect(model.id)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-gray-800">{model.name}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          model.type === "classification" ? "bg-green-100 text-green-700" :
                          model.type === "regression" ? "bg-blue-100 text-blue-700" :
                          model.type === "clustering" ? "bg-purple-100 text-purple-700" :
                          "bg-orange-100 text-orange-700"
                        }`}>
                          {model.category}
                        </span>
                      </div>
                      <input
                        type="radio"
                        name="selectedModel"
                        checked={selectedModel === model.id}
                        onChange={() => {}}
                        className="w-4 h-4 text-blue-600"
                      />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{model.description}</p>
                    <div className="text-xs text-blue-600 font-semibold">💡 {model.bestFor}</div>
                  </div>

                  <div>
                    <h5 className="text-sm font-semibold text-green-700 mb-2">장점</h5>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {model.pros.map((pro: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-1">✓</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-sm font-semibold text-red-700 mb-2">단점</h5>
                    <ul className="text-xs text-gray-600 space-y-1 mb-3">
                      {model.cons.map((con: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-red-500 mr-1">✗</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                    <div>
                      <h5 className="text-sm font-semibold text-gray-700 mb-1">주요 하이퍼파라미터</h5>
                      <div className="flex flex-wrap gap-1">
                        {model.hyperparams.map((param: string) => (
                          <span key={param} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                            {param}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* 학습 파라미터 설정 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">⚙️ 학습 파라미터 설정</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">테스트 데이터 비율</label>
              <input
                type="range"
                min="0.1"
                max="0.4"
                step="0.05"
                value={trainingConfig.testSize}
                onChange={(e) => onTrainingConfigChange({
                  ...trainingConfig,
                  testSize: parseFloat(e.target.value)
                })}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>10%</span>
                <span className="font-semibold">{(trainingConfig.testSize * 100).toFixed(0)}%</span>
                <span>40%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">교차 검증 폴드 수</label>
              <select
                value={trainingConfig.crossValidation}
                onChange={(e) => onTrainingConfigChange({
                  ...trainingConfig,
                  crossValidation: parseInt(e.target.value)
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value={3}>3-Fold</option>
                <option value={5}>5-Fold</option>
                <option value={10}>10-Fold</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">랜덤 시드</label>
              <input
                type="number"
                value={trainingConfig.randomState}
                onChange={(e) => onTrainingConfigChange({
                  ...trainingConfig,
                  randomState: parseInt(e.target.value)
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">최대 깊이 (Tree-based 모델)</label>
              <input
                type="range"
                min="3"
                max="20"
                step="1"
                value={trainingConfig.maxDepth}
                onChange={(e) => onTrainingConfigChange({
                  ...trainingConfig,
                  maxDepth: parseInt(e.target.value)
                })}
                className="w-full"
              />
              <div className="text-center text-sm font-semibold text-gray-700">{trainingConfig.maxDepth}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">학습률</label>
              <input
                type="range"
                min="0.01"
                max="0.3"
                step="0.01"
                value={trainingConfig.learningRate}
                onChange={(e) => onTrainingConfigChange({
                  ...trainingConfig,
                  learningRate: parseFloat(e.target.value)
                })}
                className="w-full"
              />
              <div className="text-center text-sm font-semibold text-gray-700">{trainingConfig.learningRate}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">추정기 개수 (Ensemble 모델)</label>
              <input
                type="range"
                min="50"
                max="500"
                step="50"
                value={trainingConfig.nEstimators}
                onChange={(e) => onTrainingConfigChange({
                  ...trainingConfig,
                  nEstimators: parseInt(e.target.value)
                })}
                className="w-full"
              />
              <div className="text-center text-sm font-semibold text-gray-700">{trainingConfig.nEstimators}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelConfigTab;