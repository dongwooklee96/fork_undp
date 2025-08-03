import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface ResultsTabProps {
  completedTasks: any[];
  selectedResultId: string | null;
  onSelectResult: (taskId: string) => void;
  mlModels: any[];
  formatDuration: (ms: number) => string;
}

const ResultsTab: React.FC<ResultsTabProps> = ({
  completedTasks,
  selectedResultId,
  onSelectResult,
  mlModels,
  formatDuration
}) => {
  const selectedTask = completedTasks.find(task => task.taskId === selectedResultId);

  if (completedTasks.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-600 text-xl">⏳</span>
          <div>
            <h3 className="font-semibold text-yellow-800">완료된 학습 결과가 없습니다</h3>
            <p className="text-sm text-yellow-700">모델 학습을 완료하면 여기에 결과가 표시됩니다.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 결과 리스트 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">✅ 완료된 학습 결과</h3>
        <div className="space-y-4">
          {completedTasks.map((task) => (
            <div
              key={task.taskId}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${
                selectedResultId === task.taskId
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => onSelectResult(task.taskId)}
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h4 className="font-semibold">{task.name}</h4>
                  <div className="text-sm text-gray-500">
                    완료: {task.endTime?.toLocaleString()} • 학습시간: {formatDuration(task.elapsedTime)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">
                    {(task.currentMetrics.accuracy * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-500">정확도</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
                <div>
                  <span className="font-medium">모델:</span>{" "}
                  {mlModels.find((m) => m.id === task.model)?.name.split(" ")[0]}
                </div>
                <div>
                  <span className="font-medium">검증 정확도:</span>{" "}
                  {(task.currentMetrics.val_accuracy * 100).toFixed(1)}%
                </div>
                <div>
                  <span className="font-medium">손실:</span> {task.currentMetrics.loss.toFixed(4)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 선택된 결과 상세 보기 */}
      {selectedTask && (
        <>
          {/* 최종 성과 요약 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">🎉 {selectedTask.name} - 상세 결과</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-green-600">최종 정확도</div>
                <div className="text-2xl font-bold text-green-700">
                  {(selectedTask.currentMetrics.accuracy * 100).toFixed(1)}%
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-blue-600">검증 정확도</div>
                <div className="text-2xl font-bold text-blue-700">
                  {(selectedTask.currentMetrics.val_accuracy * 100).toFixed(1)}%
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-sm text-purple-600">최종 손실</div>
                <div className="text-2xl font-bold text-purple-700">
                  {selectedTask.currentMetrics.loss.toFixed(4)}
                </div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-sm text-orange-600">총 학습 시간</div>
                <div className="text-2xl font-bold text-orange-700">
                  {formatDuration(selectedTask.elapsedTime)}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">학습 요약</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p><strong>모델:</strong> {mlModels.find(m => m.id === selectedTask.model)?.name}</p>
                  <p><strong>총 Epoch:</strong> {selectedTask.totalEpochs}</p>
                  <p><strong>학습 특성:</strong> {selectedTask.selectedColumns.length}개</p>
                  <p><strong>Task ID:</strong> {selectedTask.taskId}</p>
                </div>
                <div>
                  <p><strong>타겟 변수:</strong> {selectedTask.targetColumn}</p>
                  <p><strong>테스트 비율:</strong> {(selectedTask.trainingConfig.testSize * 100).toFixed(0)}%</p>
                  <p><strong>교차 검증:</strong> {selectedTask.trainingConfig.crossValidation}-Fold</p>
                  <p><strong>완료 시간:</strong> {selectedTask.endTime?.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 성과 메트릭 차트 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">📊 학습 곡선</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={[
                    { epoch: 0, accuracy: 0.65, val_accuracy: 0.62, loss: 0.85, val_loss: 0.88 },
                    { epoch: 10, accuracy: 0.75, val_accuracy: 0.71, loss: 0.65, val_loss: 0.72 },
                    { epoch: 20, accuracy: 0.85, val_accuracy: 0.81, loss: 0.45, val_loss: 0.52 },
                    { epoch: 30, accuracy: 0.9, val_accuracy: 0.87, loss: 0.3, val_loss: 0.38 },
                    { epoch: 40, accuracy: 0.93, val_accuracy: 0.89, loss: 0.2, val_loss: 0.28 },
                    {
                      epoch: 50,
                      accuracy: selectedTask.currentMetrics.accuracy,
                      val_accuracy: selectedTask.currentMetrics.val_accuracy,
                      loss: selectedTask.currentMetrics.loss,
                      val_loss: selectedTask.currentMetrics.val_loss,
                    },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="epoch" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" name="훈련 정확도" />
                  <Line type="monotone" dataKey="val_accuracy" stroke="#3b82f6" name="검증 정확도" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 특성 중요도 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">🔍 특성 중요도</h3>
            <div className="space-y-3">
              {selectedTask.selectedColumns.slice(0, 8).map((col: string, index: number) => {
                const importance = Math.random() * 0.8 + 0.1;
                return (
                  <div key={col} className="flex items-center">
                    <div className="w-32 text-sm font-medium text-gray-700 truncate">{col}</div>
                    <div className="flex-1 mx-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${importance * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="w-16 text-sm text-gray-600 text-right">
                      {(importance * 100).toFixed(1)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultsTab;