import React from "react";

interface TrainingTabProps {
  selectedColumns: string[];
  targetColumn: string;
  selectedModel: string;
  trainingConfig: any;
  runningTasks: any[];
  currentTask: any;
  mlModels: any[];
  onStartTraining: () => void;
  onCancelTraining: (taskId: string) => void;
  onSelectTask: (task: any) => void;
  formatDuration: (ms: number) => string;
}

const TrainingTab: React.FC<TrainingTabProps> = ({
  selectedColumns,
  targetColumn,
  selectedModel,
  trainingConfig,
  runningTasks,
  currentTask,
  mlModels,
  onStartTraining,
  onCancelTraining,
  onSelectTask,
  formatDuration
}) => {
  const canStartTraining = selectedColumns.length > 0 && targetColumn && selectedModel;

  return (
    <div className="space-y-6">
      {/* 학습 설정 요약 */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">📋 학습 설정 요약</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">선택된 특성</h4>
            <div className="max-h-32 overflow-y-auto">
              {selectedColumns.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {selectedColumns.map((col) => (
                    <span key={col} className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                      {col}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">특성이 선택되지 않았습니다</p>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-2">모델 설정</h4>
            <div className="text-sm space-y-1">
              <div>타겟: <span className="font-medium">{targetColumn || "선택되지 않음"}</span></div>
              <div>선택된 모델: <span className="font-medium">
                {selectedModel ? mlModels.find((m) => m.id === selectedModel)?.name : "선택되지 않음"}
              </span></div>
              <div>테스트 비율: <span className="font-medium">{(trainingConfig.testSize * 100).toFixed(0)}%</span></div>
              <div>교차 검증: <span className="font-medium">{trainingConfig.crossValidation}-Fold</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* 학습 실행 버튼 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold mb-4">🚀 새 모델 학습 시작</h3>
        <div className="mb-4">
          <p className="text-gray-600 mb-2">선택된 설정으로 새로운 머신러닝 모델을 학습합니다.</p>
          <p className="text-sm text-gray-500">예상 학습 시간: 약 5-15분 (데이터 크기에 따라 달라질 수 있습니다)</p>
        </div>

        <button
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-colors ${
            canStartTraining ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={!canStartTraining}
          onClick={onStartTraining}
        >
          {canStartTraining ? "🚀 새 모델 학습 시작" : "⚠️ 설정을 완료해주세요"}
        </button>

        {!canStartTraining && (
          <div className="mt-3 text-sm text-red-600">
            {!selectedColumns.length && "• 학습 특성을 선택해주세요"}<br />
            {!targetColumn && "• 타겟 변수를 선택해주세요"}<br />
            {!selectedModel && "• 머신러닝 모델을 선택해주세요"}
          </div>
        )}
      </div>

      {/* 진행중인 학습 태스크 리스트 */}
      {runningTasks.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">🔄 진행중인 학습 태스크</h3>
          <div className="space-y-4">
            {runningTasks.map((task) => (
              <div
                key={task.taskId}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  currentTask?.taskId === task.taskId
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => onSelectTask(task)}
              >
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <h4 className="font-semibold">{task.name}</h4>
                    <div className="text-sm text-gray-500">
                      Task ID: {task.taskId} • 시작: {task.startTime?.toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{task.progress.toFixed(1)}%</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onCancelTraining(task.taskId);
                      }}
                      className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition-colors"
                    >
                      중단
                    </button>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(task.progress, 2)}%` }}
                  ></div>
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  Epoch {task.currentEpoch}/{task.totalEpochs} • 정확도:{" "}
                  {(task.currentMetrics.accuracy * 100).toFixed(1)}% • 경과시간:{" "}
                  {task.elapsedTime ? formatDuration(task.elapsedTime) : "0m 0s"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 현재 선택된 태스크 상세 모니터링 */}
      {currentTask && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">
              {currentTask.status === "running" && "🔄 학습 진행 중"}
              {currentTask.status === "completed" && "✅ 학습 완료"}
              {currentTask.status === "failed" && "❌ 학습 실패"}
              {currentTask.status === "cancelled" && "⏹️ 학습 중단"}: {currentTask.name}
            </h3>
            <span className="text-sm text-gray-500">Task ID: {currentTask.taskId}</span>
          </div>

          {/* 진행률 바 */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>진행률</span>
              <span className="font-semibold">{currentTask.progress.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentTask.status === "completed" ? "bg-green-600" :
                  currentTask.status === "failed" ? "bg-red-600" :
                  currentTask.status === "cancelled" ? "bg-orange-600" : "bg-blue-600"
                }`}
                style={{ width: `${Math.max(currentTask.progress, 2)}%` }}
              ></div>
            </div>
          </div>

          {/* 실시간 메트릭 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">Epoch</div>
              <div className="text-lg font-bold">{currentTask.currentEpoch}/{currentTask.totalEpochs}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">정확도</div>
              <div className="text-lg font-bold text-green-600">
                {(currentTask.currentMetrics.accuracy * 100).toFixed(1)}%
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">손실</div>
              <div className="text-lg font-bold text-red-600">
                {currentTask.currentMetrics.loss.toFixed(4)}
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">검증 정확도</div>
              <div className="text-lg font-bold text-blue-600">
                {(currentTask.currentMetrics.val_accuracy * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          {/* 시간 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-sm text-blue-600">경과 시간</div>
              <div className="text-lg font-bold text-blue-800">
                {currentTask.elapsedTime ? formatDuration(currentTask.elapsedTime) : "0m 0s"}
              </div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-sm text-green-600">예상 남은 시간</div>
              <div className="text-lg font-bold text-green-800">
                {currentTask.estimatedTimeRemaining && currentTask.status === "running"
                  ? formatDuration(currentTask.estimatedTimeRemaining)
                  : "계산 중..."
                }
              </div>
            </div>
          </div>

          {/* 실시간 로그 */}
          <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-green-300">학습 로그</span>
              <span className="text-xs text-gray-400">최근 20개 항목</span>
            </div>
            {currentTask.logs?.map((log: string, index: number) => (
              <div key={index} className="mb-1">{log}</div>
            ))}
            {(!currentTask.logs || currentTask.logs.length === 0) && (
              <div className="text-gray-500">로그 대기 중...</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainingTab;