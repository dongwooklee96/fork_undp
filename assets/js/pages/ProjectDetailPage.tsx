import React, { useState, useEffect } from "react";
import SideLayout from "../components/side_layouts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  LineChart,
  Line,
} from "recharts";

const ProjectDetailPage = () => {
  const [activeTab, setActiveTab] = useState("data-selection");
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [targetColumn, setTargetColumn] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [modelTypeFilter, setModelTypeFilter] = useState("all");
  const [trainingConfig, setTrainingConfig] = useState({
    testSize: 0.2,
    randomState: 42,
    crossValidation: 5,
    maxDepth: 10,
    learningRate: 0.1,
    nEstimators: 100,
  });

  // 학습 태스크 리스트 관리
  const [runningTasks, setRunningTasks] = useState<any[]>([]);
  const [completedTasks, setCompletedTasks] = useState<any[]>([]);
  const [selectedResultId, setSelectedResultId] = useState<string | null>(null);

  // 현재 활성 태스크 (학습 실행 탭에서 표시)
  const [currentTask, setCurrentTask] = useState<any>(null);

  // 프로젝트 기본 정보
  const projectInfo = {
    id: 1,
    name: "그린워싱 탐지 모델 학습 프로젝트",
    description:
      "UNDP 프로젝트 데이터를 활용한 그린워싱 패턴 탐지 머신러닝 모델 개발",
    datasetSize: "2,985,840 rows × 86 columns",
    status: "데이터 준비",
    progress: 25,
    startDate: "2024-01-15",
    endDate: "2024-12-31",
    manager: "김철수",
  };

  // 사용 가능한 데이터 컬럼들
  const availableColumns = [
    {
      name: "Year",
      type: "numeric",
      description: "연도",
      nullCount: 0,
      uniqueValues: 11,
      sampleValues: [2014, 2019, 2023],
    },
    {
      name: "DonorCode",
      type: "numeric",
      description: "기부자 코드",
      nullCount: 0,
      uniqueValues: 207,
      sampleValues: [1, 302, 1650],
    },
    {
      name: "DonorName",
      type: "categorical",
      description: "기부자명",
      nullCount: 0,
      uniqueValues: 210,
      sampleValues: ["Adaptation Fund", "World Bank", "World Trade Organisation"],
    },
    {
      name: "AgencyCode",
      type: "numeric",
      description: "기관 코드",
      nullCount: 895,
      uniqueValues: 79,
      sampleValues: [1, 2, 8],
    },
    {
      name: "AgencyName",
      type: "categorical",
      description: "기관명",
      nullCount: 895,
      uniqueValues: 594,
      sampleValues: ["Abu Dhabi Department of Finance", "UNDP", "World Bank"],
    },
    {
      name: "RecipientCode",
      type: "numeric",
      description: "수혜국 코드",
      nullCount: 0,
      uniqueValues: 191,
      sampleValues: [55, 408, 689],
    },
    {
      name: "RecipientName",
      type: "categorical",
      description: "수혜국명",
      nullCount: 0,
      uniqueValues: 161,
      sampleValues: ["Afghanistan", "Kenya", "Zimbabwe"],
    },
    {
      name: "RegionName",
      type: "categorical",
      description: "지역명",
      nullCount: 895,
      uniqueValues: 16,
      sampleValues: ["Africa", "Asia", "South of Sahara"],
    },
    {
      name: "IncomegroupName",
      type: "categorical",
      description: "소득그룹",
      nullCount: 895,
      uniqueValues: 5,
      sampleValues: ["LDCs", "LMICs", "UMICs"],
    },
    {
      name: "FlowName",
      type: "categorical",
      description: "자금 흐름 유형",
      nullCount: 0,
      uniqueValues: 6,
      sampleValues: ["ODA Grants", "ODA Loans", "Equity Investment"],
    },
    {
      name: "USD_Commitment",
      type: "numeric",
      description: "약정액 (USD, 백만)",
      nullCount: 738304,
      uniqueValues: 375900,
      sampleValues: [0.0, 0.011, 0.138],
    },
    {
      name: "USD_Disbursement",
      type: "numeric",
      description: "지출액 (USD, 백만)",
      nullCount: 186909,
      uniqueValues: 699992,
      sampleValues: [0.002, 0.030, 0.208],
    },
    {
      name: "PurposeName",
      type: "categorical",
      description: "목적",
      nullCount: 0,
      uniqueValues: 300,
      sampleValues: ["Education", "Health", "Water Supply"],
    },
    {
      name: "SectorName",
      type: "categorical",
      description: "섹터명",
      nullCount: 1792,
      uniqueValues: 50,
      sampleValues: ["Education", "Health", "Water Supply"],
    },
    {
      name: "ProjectTitle",
      type: "text",
      description: "프로젝트 제목",
      nullCount: 100021,
      uniqueValues: 552356,
      sampleValues: ["Clean Water Initiative", "Solar Energy Program"],
    },
    {
      name: "ShortDescription",
      type: "text",
      description: "프로젝트 간단 설명",
      nullCount: 44788,
      uniqueValues: 661400,
      sampleValues: ["Community water project", "Renewable energy development"],
    },
    {
      name: "LongDescription",
      type: "text",
      description: "프로젝트 상세 설명",
      nullCount: 347265,
      uniqueValues: 886710,
      sampleValues: ["Detailed project description...", "Comprehensive program..."],
    },
    {
      name: "SDGfocus",
      type: "categorical",
      description: "SDG 목표",
      nullCount: 1792984,
      uniqueValues: 29356,
      sampleValues: ["1.4", "9.3", "17.9"],
    },
    {
      name: "Gender",
      type: "numeric",
      description: "성평등 마커 (0-2)",
      nullCount: 775434,
      uniqueValues: 3,
      sampleValues: [0, 1, 2],
    },
    {
      name: "Environment",
      type: "numeric",
      description: "환경 마커 (0-2)",
      nullCount: 1012000,
      uniqueValues: 3,
      sampleValues: [0, 1, 2],
    },
    {
      name: "ClimateMitigation",
      type: "numeric",
      description: "기후완화 마커 (0-2)",
      nullCount: 1001456,
      uniqueValues: 3,
      sampleValues: [0, 1, 2],
    },
    {
      name: "ClimateAdaptation",
      type: "numeric",
      description: "기후적응 마커 (0-2)",
      nullCount: 1000456,
      uniqueValues: 3,
      sampleValues: [0, 1, 2],
    },
    {
      name: "Biodiversity",
      type: "numeric",
      description: "생물다양성 마커 (0-2)",
      nullCount: 1061678,
      uniqueValues: 3,
      sampleValues: [0, 1, 2],
    },
  ];

  // 구체적인 머신러닝 모델들
  const mlModels = [
    {
      id: "random_forest_classifier",
      name: "Random Forest Classifier",
      type: "classification",
      category: "앙상블",
      description: "여러 의사결정 트리를 조합한 분류 모델",
      pros: ["높은 정확도", "특성 중요도 제공", "과적합 방지"],
      cons: ["해석이 어려움", "메모리 사용량 높음"],
      hyperparams: ["n_estimators", "max_depth", "min_samples_split"],
      bestFor: "중간 크기 데이터셋의 분류",
    },
    {
      id: "random_forest_regressor",
      name: "Random Forest Regressor",
      type: "regression",
      category: "앙상블",
      description: "여러 의사결정 트리를 조합한 회귀 모델",
      pros: ["높은 정확도", "특성 중요도 제공", "과적합 방지"],
      cons: ["해석이 어려움", "메모리 사용량 높음"],
      hyperparams: ["n_estimators", "max_depth", "min_samples_split"],
      bestFor: "중간 크기 데이터셋의 회귀",
    },
    {
      id: "xgboost_classifier",
      name: "XGBoost Classifier",
      type: "classification",
      category: "그래디언트 부스팅",
      description: "극한 그래디언트 부스팅 분류 모델",
      pros: ["매우 높은 성능", "빠른 학습", "결측값 처리"],
      cons: ["하이퍼파라미터 튜닝 복잡", "과적합 위험"],
      hyperparams: ["learning_rate", "max_depth", "n_estimators", "subsample"],
      bestFor: "구조화된 데이터의 고성능 분류",
    },
    {
      id: "xgboost_regressor",
      name: "XGBoost Regressor",
      type: "regression",
      category: "그래디언트 부스팅",
      description: "극한 그래디언트 부스팅 회귀 모델",
      pros: ["매우 높은 성능", "빠른 학습", "결측값 처리"],
      cons: ["하이퍼파라미터 튜닝 복잡", "과적합 위험"],
      hyperparams: ["learning_rate", "max_depth", "n_estimators", "subsample"],
      bestFor: "구조화된 데이터의 고성능 회귀",
    },
    {
      id: "logistic_regression",
      name: "Logistic Regression",
      type: "classification",
      category: "선형 모델",
      description: "로지스틱 함수를 사용한 선형 분류 모델",
      pros: ["해석 용이", "빠른 학습", "확률 제공"],
      cons: ["선형 관계만 학습", "복잡한 패턴 한계"],
      hyperparams: ["C", "penalty", "solver"],
      bestFor: "단순한 선형 분류 문제",
    },
    {
      id: "linear_regression",
      name: "Linear Regression",
      type: "regression",
      category: "선형 모델",
      description: "최소제곱법을 사용한 선형 회귀 모델",
      pros: ["해석 용이", "빠른 학습", "간단함"],
      cons: ["선형 관계만 학습", "이상값에 민감"],
      hyperparams: ["fit_intercept", "normalize"],
      bestFor: "단순한 선형 회귀 문제",
    },
    {
      id: "svm_classifier",
      name: "Support Vector Machine (SVM) Classifier",
      type: "classification",
      category: "커널 방법",
      description: "서포트 벡터를 이용한 분류 모델",
      pros: ["비선형 패턴 학습", "고차원 데이터 적합", "과적합 방지"],
      cons: ["대용량 데이터 부적합", "확률 미제공"],
      hyperparams: ["C", "kernel", "gamma"],
      bestFor: "중소규모 비선형 분류",
    },
    {
      id: "svm_regressor",
      name: "Support Vector Machine (SVM) Regressor",
      type: "regression",
      category: "커널 방법",
      description: "서포트 벡터를 이용한 회귀 모델",
      pros: ["비선형 패턴 학습", "고차원 데이터 적합", "robust"],
      cons: ["대용량 데이터 부적합", "하이퍼파라미터 민감"],
      hyperparams: ["C", "kernel", "gamma", "epsilon"],
      bestFor: "중소규모 비선형 회귀",
    },
    {
      id: "kmeans",
      name: "K-Means Clustering",
      type: "clustering",
      category: "클러스터링",
      description: "중심점 기반 클러스터링 알고리즘",
      pros: ["간단하고 빠름", "구현 용이", "대용량 데이터 적합"],
      cons: ["클러스터 수 사전 지정", "구형 클러스터만 감지"],
      hyperparams: ["n_clusters", "init", "max_iter"],
      bestFor: "구형 클러스터 탐지",
    },
    {
      id: "isolation_forest",
      name: "Isolation Forest",
      type: "anomaly",
      category: "이상 탐지",
      description: "고립을 통한 이상값 탐지 알고리즘",
      pros: ["빠른 속도", "메모리 효율적", "라벨 불필요"],
      cons: ["고차원 데이터 한계", "파라미터 튜닝 어려움"],
      hyperparams: ["n_estimators", "contamination", "max_samples"],
      bestFor: "대용량 데이터의 이상값 탐지",
    },
  ];

  // 데이터 품질 통계
  const dataQualityStats = {
    totalRows: 2985840,
    completenessScore: 0.72,
    duplicates: 1234,
    outliers: 15678,
    missingDataByColumn: [
      { column: "SDGfocus", missing: 1792984, percentage: 60.07 },
      { column: "LongDescription", missing: 347265, percentage: 11.62 },
      { column: "ProjectTitle", missing: 100021, percentage: 3.35 },
    ],
  };

  const handleColumnToggle = (columnName: string) => {
    setSelectedColumns((prev) =>
      prev.includes(columnName)
        ? prev.filter((col) => col !== columnName)
        : [...prev, columnName],
    );
  };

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

  const getColumnTypeIcon = (type: string) => {
    switch (type) {
      case "text":
        return "📝";
      case "numeric":
        return "🔢";
      case "categorical":
        return "🏷️";
      default:
        return "❓";
    }
  };

  // 학습 시작 함수
  const startTraining = () => {
    const taskId = `task_${Date.now()}`;
    const newTask = {
      taskId,
      name: `${mlModels.find((m) => m.id === selectedModel)?.name} 학습`,
      model: selectedModel,
      targetColumn,
      selectedColumns: [...selectedColumns],
      trainingConfig: { ...trainingConfig },
      status: "running",
      progress: 0,
      currentEpoch: 0,
      totalEpochs: 50,
      currentMetrics: {
        accuracy: 0,
        loss: 0,
        val_accuracy: 0,
        val_loss: 0,
      },
      elapsedTime: 0,
      estimatedTimeRemaining: 0,
      logs: [`[${new Date().toLocaleTimeString()}] 학습 시작...`],
      startTime: new Date(),
      endTime: null,
      createdAt: new Date(),
    };

    // 실행 중인 태스크 목록에 추가
    setRunningTasks((prev) => [...prev, newTask]);
    setCurrentTask(newTask);
    setActiveTab("training");

    // 모의 학습 진행률 업데이트
    simulateTraining(taskId);
  };

  // 모의 학습 진행률 시뮬레이션
  const simulateTraining = (taskId: string) => {
    let progress = 0;
    let epoch = 0;
    const totalEpochs = 50;

    const interval = setInterval(() => {
      progress += Math.random() * 4; // 0-4% 증가
      epoch = Math.floor((progress / 100) * totalEpochs);

      if (progress >= 100) {
        progress = 100;
        epoch = totalEpochs;
        clearInterval(interval);

        // 완료된 태스크를 완료 목록으로 이동
        setRunningTasks((prev) =>
          prev.filter((task) => task.taskId !== taskId),
        );

        const completedTask = {
          taskId,
          name: `${mlModels.find((m) => m.id === selectedModel)?.name} 학습`,
          model: selectedModel,
          targetColumn,
          selectedColumns: [...selectedColumns],
          trainingConfig: { ...trainingConfig },
          status: "completed",
          progress: 100,
          currentEpoch: totalEpochs,
          totalEpochs,
          currentMetrics: {
            accuracy: 0.94 + Math.random() * 0.05,
            loss: 0.1 + Math.random() * 0.1,
            val_accuracy: 0.91 + Math.random() * 0.05,
            val_loss: 0.15 + Math.random() * 0.1,
          },
          elapsedTime: Date.now() - currentTask?.startTime?.getTime(),
          estimatedTimeRemaining: 0,
          logs: [
            ...(currentTask?.logs || []),
            `[${new Date().toLocaleTimeString()}] 학습 완료!`,
          ],
          startTime: currentTask?.startTime,
          endTime: new Date(),
          createdAt: currentTask?.createdAt,
        };

        setCompletedTasks((prev) => [completedTask, ...prev]);
        setCurrentTask(null);
        return;
      }

      const newLog = `[${new Date().toLocaleTimeString()}] Epoch ${epoch}/${totalEpochs} - Loss: ${(Math.random() * 0.5 + 0.1).toFixed(4)} - Accuracy: ${(0.7 + Math.random() * 0.3).toFixed(4)}`;

      // 실행 중인 태스크와 현재 태스크 업데이트
      const updatedTask = {
        progress: Math.min(progress, 100),
        currentEpoch: epoch,
        logs: [...(currentTask?.logs?.slice(-20) || []), newLog],
        currentMetrics: {
          accuracy: Math.min(0.7 + (progress / 100) * 0.25, 0.95),
          loss: Math.max(0.5 - (progress / 100) * 0.4, 0.1),
          val_accuracy: Math.min(0.65 + (progress / 100) * 0.25, 0.92),
          val_loss: Math.max(0.6 - (progress / 100) * 0.4, 0.15),
        },
        elapsedTime: Date.now() - currentTask?.startTime?.getTime(),
        estimatedTimeRemaining:
          progress > 5
            ? ((Date.now() - currentTask?.startTime?.getTime()) / progress) *
              (100 - progress)
            : 0,
      };

      setRunningTasks((prev) =>
        prev.map((task) =>
          task.taskId === taskId ? { ...task, ...updatedTask } : task,
        ),
      );

      setCurrentTask((prev) =>
        prev?.taskId === taskId ? { ...prev, ...updatedTask } : prev,
      );
    }, 1000); // 1초마다 업데이트
  };

  // 학습 중단 함수
  const cancelTraining = (taskId: string) => {
    setRunningTasks((prev) =>
      prev.map((task) =>
        task.taskId === taskId
          ? {
              ...task,
              status: "cancelled",
              endTime: new Date(),
              logs: [
                ...task.logs,
                `[${new Date().toLocaleTimeString()}] 학습이 사용자에 의해 중단되었습니다.`,
              ],
            }
          : task,
      ),
    );

    if (currentTask?.taskId === taskId) {
      setCurrentTask((prev) => ({
        ...prev,
        status: "cancelled",
        endTime: new Date(),
        logs: [
          ...prev.logs,
          `[${new Date().toLocaleTimeString()}] 학습이 사용자에 의해 중단되었습니다.`,
        ],
      }));
    }
  };

  // 시간 포맷팅 함수
  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  return (
    <div className="space-y-6">
      {/* 프로젝트 헤더 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {projectInfo.name}
            </h1>
            <p className="text-gray-600">{projectInfo.description}</p>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-700">
              {projectInfo.status}
            </span>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-700">
                {projectInfo.datasetSize}
              </div>
              <div className="text-sm text-gray-500">데이터셋 크기</div>
            </div>
          </div>
        </div>

      </div>

      {/* 탭 네비게이션 */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: "data-selection", name: "데이터 선택", icon: "📊" },
              { id: "model-config", name: "모델 설정", icon: "⚙️" },
              { id: "training", name: "학습 실행", icon: "🚀" },
              { id: "results", name: "결과 분석", icon: "📈" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.icon} {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* 데이터 선택 탭 */}
          {activeTab === "data-selection" && (
            <div className="space-y-6">
              {/* 데이터 품질 요약 */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">
                  📋 데이터 품질 요약
                </h3>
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
                  <h3 className="text-lg font-semibold">
                    🎯 학습 데이터 컬럼 선택
                  </h3>
                  <div className="text-sm text-gray-600">
                    선택된 컬럼:{" "}
                    <span className="font-semibold text-blue-600">
                      {selectedColumns.length}
                    </span>
                    개
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          선택
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          컬럼명
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          타입
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          설명
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          결측값
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          고유값
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          샘플 값
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {availableColumns.map((column) => (
                        <tr
                          key={column.name}
                          className={`hover:bg-gray-50 cursor-pointer ${
                            selectedColumns.includes(column.name)
                              ? "bg-blue-50"
                              : ""
                          }`}
                          onClick={() => handleColumnToggle(column.name)}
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
                            <div className="flex items-center">
                              <div className="text-sm font-medium text-gray-900">
                                {column.name}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getColumnTypeColor(column.type)}`}
                            >
                              {column.type}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div
                              className="text-sm text-gray-900 max-w-xs truncate"
                              title={column.description}
                            >
                              {column.description}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <div className="flex items-center">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  column.nullCount === 0
                                    ? "bg-green-100 text-green-800"
                                    : column.nullCount < 100
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-red-100 text-red-800"
                                }`}
                              >
                                {column.nullCount}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {column.uniqueValues.toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-xs text-gray-700 font-mono max-w-xs truncate">
                              {column.sampleValues
                                .slice(0, 2)
                                .map((val) =>
                                  typeof val === "string" ? `"${val}"` : val,
                                )
                                .join(", ")}
                              ...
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
                <h3 className="text-lg font-semibold mb-4">
                  🎯 예측 타겟 변수 선택
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      targetColumn === "ClimateMitigation"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setTargetColumn("ClimateMitigation")}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">기후완화 마커</h4>
                      <input
                        type="radio"
                        name="target"
                        checked={targetColumn === "ClimateMitigation"}
                        onChange={() => {}}
                        className="w-4 h-4 text-green-600"
                      />
                    </div>
                    <p className="text-sm text-gray-600">
                      카테고리 (0, 1, 2) - 분류 분석에 적합
                    </p>
                  </div>

                  <div
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      targetColumn === "ClimateAdaptation"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setTargetColumn("ClimateAdaptation")}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">기후적응 마커</h4>
                      <input
                        type="radio"
                        name="target"
                        checked={targetColumn === "ClimateAdaptation"}
                        onChange={() => {}}
                        className="w-4 h-4 text-green-600"
                      />
                    </div>
                    <p className="text-sm text-gray-600">
                      카테고리 (0, 1, 2) - 분류 분석에 적합
                    </p>
                  </div>

                  <div
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      targetColumn === "USD_Commitment"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setTargetColumn("USD_Commitment")}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">약정액 (USD)</h4>
                      <input
                        type="radio"
                        name="target"
                        checked={targetColumn === "USD_Commitment"}
                        onChange={() => {}}
                        className="w-4 h-4 text-green-600"
                      />
                    </div>
                    <p className="text-sm text-gray-600">
                      연속형 수치 - 회귀 분석에 적합
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 모델 선택 탭 */}
          {activeTab === "model-config" && (
            <div className="space-y-6">
              {/* 모델 유형 필터 */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setModelTypeFilter("all")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      modelTypeFilter === "all"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    전체
                  </button>
                  <button
                    onClick={() => setModelTypeFilter("classification")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      modelTypeFilter === "classification"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    분류
                  </button>
                  <button
                    onClick={() => setModelTypeFilter("regression")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      modelTypeFilter === "regression"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    회귀
                  </button>
                  <button
                    onClick={() => setModelTypeFilter("clustering")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      modelTypeFilter === "clustering"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    클러스터링
                  </button>
                  <button
                    onClick={() => setModelTypeFilter("anomaly")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      modelTypeFilter === "anomaly"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    이상탐지
                  </button>
                </div>
              </div>

              {/* 머신러닝 모델 선택 */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">
                  🤖 머신러닝 모델 선택
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {mlModels
                    .filter(
                      (model) =>
                        modelTypeFilter === "all" ||
                        model.type === modelTypeFilter,
                    )
                    .map((model) => (
                      <div
                        key={model.id}
                        className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                          selectedModel === model.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setSelectedModel(model.id)}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                          {/* 모델 기본 정보 */}
                          <div className="lg:col-span-2">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold text-gray-800">
                                  {model.name}
                                </h4>
                                <span
                                  className={`px-2 py-1 text-xs rounded-full ${
                                    model.type === "classification"
                                      ? "bg-green-100 text-green-700"
                                      : model.type === "regression"
                                        ? "bg-blue-100 text-blue-700"
                                        : model.type === "clustering"
                                          ? "bg-purple-100 text-purple-700"
                                          : "bg-orange-100 text-orange-700"
                                  }`}
                                >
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
                            <p className="text-sm text-gray-600 mb-3">
                              {model.description}
                            </p>
                            <div className="text-xs text-blue-600 font-semibold">
                              💡 {model.bestFor}
                            </div>
                          </div>

                          {/* 장단점 */}
                          <div>
                            <h5 className="text-sm font-semibold text-green-700 mb-2">
                              장점
                            </h5>
                            <ul className="text-xs text-gray-600 space-y-1">
                              {model.pros.map((pro, index) => (
                                <li key={index} className="flex items-start">
                                  <span className="text-green-500 mr-1">✓</span>
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h5 className="text-sm font-semibold text-red-700 mb-2">
                              단점
                            </h5>
                            <ul className="text-xs text-gray-600 space-y-1 mb-3">
                              {model.cons.map((con, index) => (
                                <li key={index} className="flex items-start">
                                  <span className="text-red-500 mr-1">✗</span>
                                  {con}
                                </li>
                              ))}
                            </ul>

                            <div>
                              <h5 className="text-sm font-semibold text-gray-700 mb-1">
                                주요 하이퍼파라미터
                              </h5>
                              <div className="flex flex-wrap gap-1">
                                {model.hyperparams.map((param) => (
                                  <span
                                    key={param}
                                    className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                                  >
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
                <h3 className="text-lg font-semibold mb-4">
                  ⚙️ 학습 파라미터 설정
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        테스트 데이터 비율
                      </label>
                      <input
                        type="range"
                        min="0.1"
                        max="0.4"
                        step="0.05"
                        value={trainingConfig.testSize}
                        onChange={(e) =>
                          setTrainingConfig({
                            ...trainingConfig,
                            testSize: parseFloat(e.target.value),
                          })
                        }
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>10%</span>
                        <span className="font-semibold">
                          {(trainingConfig.testSize * 100).toFixed(0)}%
                        </span>
                        <span>40%</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        교차 검증 폴드 수
                      </label>
                      <select
                        value={trainingConfig.crossValidation}
                        onChange={(e) =>
                          setTrainingConfig({
                            ...trainingConfig,
                            crossValidation: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      >
                        <option value={3}>3-Fold</option>
                        <option value={5}>5-Fold</option>
                        <option value={10}>10-Fold</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        랜덤 시드
                      </label>
                      <input
                        type="number"
                        value={trainingConfig.randomState}
                        onChange={(e) =>
                          setTrainingConfig({
                            ...trainingConfig,
                            randomState: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        최대 깊이 (Tree-based 모델)
                      </label>
                      <input
                        type="range"
                        min="3"
                        max="20"
                        step="1"
                        value={trainingConfig.maxDepth}
                        onChange={(e) =>
                          setTrainingConfig({
                            ...trainingConfig,
                            maxDepth: parseInt(e.target.value),
                          })
                        }
                        className="w-full"
                      />
                      <div className="text-center text-sm font-semibold text-gray-700">
                        {trainingConfig.maxDepth}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        학습률
                      </label>
                      <input
                        type="range"
                        min="0.01"
                        max="0.3"
                        step="0.01"
                        value={trainingConfig.learningRate}
                        onChange={(e) =>
                          setTrainingConfig({
                            ...trainingConfig,
                            learningRate: parseFloat(e.target.value),
                          })
                        }
                        className="w-full"
                      />
                      <div className="text-center text-sm font-semibold text-gray-700">
                        {trainingConfig.learningRate}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        추정기 개수 (Ensemble 모델)
                      </label>
                      <input
                        type="range"
                        min="50"
                        max="500"
                        step="50"
                        value={trainingConfig.nEstimators}
                        onChange={(e) =>
                          setTrainingConfig({
                            ...trainingConfig,
                            nEstimators: parseInt(e.target.value),
                          })
                        }
                        className="w-full"
                      />
                      <div className="text-center text-sm font-semibold text-gray-700">
                        {trainingConfig.nEstimators}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 학습 실행 탭 */}
          {activeTab === "training" && (
            <div className="space-y-6">
              {/* 학습 설정 요약 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">
                  📋 학습 설정 요약
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      선택된 특성
                    </h4>
                    <div className="max-h-32 overflow-y-auto">
                      {selectedColumns.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {selectedColumns.map((col) => (
                            <span
                              key={col}
                              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded"
                            >
                              {col}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">
                          특성이 선택되지 않았습니다
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      모델 설정
                    </h4>
                    <div className="text-sm space-y-1">
                      <div>
                        타겟:{" "}
                        <span className="font-medium">
                          {targetColumn || "선택되지 않음"}
                        </span>
                      </div>
                      <div>
                        선택된 모델:{" "}
                        <span className="font-medium">
                          {selectedModel
                            ? mlModels.find((m) => m.id === selectedModel)?.name
                            : "선택되지 않음"}
                        </span>
                      </div>
                      <div>
                        테스트 비율:{" "}
                        <span className="font-medium">
                          {(trainingConfig.testSize * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div>
                        교차 검증:{" "}
                        <span className="font-medium">
                          {trainingConfig.crossValidation}-Fold
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 학습 실행 버튼 */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold mb-4">
                  🚀 새 모델 학습 시작
                </h3>
                <div className="mb-4">
                  <p className="text-gray-600 mb-2">
                    선택된 설정으로 새로운 머신러닝 모델을 학습합니다.
                  </p>
                  <p className="text-sm text-gray-500">
                    예상 학습 시간: 약 5-15분 (데이터 크기에 따라 달라질 수
                    있습니다)
                  </p>
                </div>

                <button
                  className={`px-8 py-3 rounded-lg font-semibold text-white transition-colors ${
                    selectedColumns.length > 0 && targetColumn && selectedModel
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                  disabled={
                    !(
                      selectedColumns.length > 0 &&
                      targetColumn &&
                      selectedModel
                    )
                  }
                  onClick={startTraining}
                >
                  {selectedColumns.length > 0 && targetColumn && selectedModel
                    ? "🚀 새 모델 학습 시작"
                    : "⚠️ 설정을 완료해주세요"}
                </button>

                {!(
                  selectedColumns.length > 0 &&
                  targetColumn &&
                  selectedModel
                ) && (
                  <div className="mt-3 text-sm text-red-600">
                    {!selectedColumns.length && "• 학습 특성을 선택해주세요"}
                    <br />
                    {!targetColumn && "• 타겟 변수를 선택해주세요"}
                    <br />
                    {!selectedModel && "• 머신러닝 모델을 선택해주세요"}
                  </div>
                )}
              </div>

              {/* 진행중인 학습 태스크 리스트 */}
              {runningTasks.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    🔄 진행중인 학습 태스크
                  </h3>
                  <div className="space-y-4">
                    {runningTasks.map((task) => (
                      <div
                        key={task.taskId}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          currentTask?.taskId === task.taskId
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setCurrentTask(task)}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <div>
                            <h4 className="font-semibold">{task.name}</h4>
                            <div className="text-sm text-gray-500">
                              Task ID: {task.taskId} • 시작:{" "}
                              {task.startTime?.toLocaleTimeString()}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">
                              {task.progress.toFixed(1)}%
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                cancelTraining(task.taskId);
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
                          {(task.currentMetrics.accuracy * 100).toFixed(1)}% •
                          경과시간:{" "}
                          {task.elapsedTime
                            ? formatDuration(task.elapsedTime)
                            : "0m 0s"}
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
                      {currentTask.status === "cancelled" &&
                        "⏹️ 학습 중단"}: {currentTask.name}
                    </h3>
                    <span className="text-sm text-gray-500">
                      Task ID: {currentTask.taskId}
                    </span>
                  </div>

                  {/* 진행률 바 */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span>진행률</span>
                      <span className="font-semibold">
                        {currentTask.progress.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-300 ${
                          currentTask.status === "completed"
                            ? "bg-green-600"
                            : currentTask.status === "failed"
                              ? "bg-red-600"
                              : currentTask.status === "cancelled"
                                ? "bg-orange-600"
                                : "bg-blue-600"
                        }`}
                        style={{
                          width: `${Math.max(currentTask.progress, 2)}%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* 실시간 메트릭 */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-500">Epoch</div>
                      <div className="text-lg font-bold">
                        {currentTask.currentEpoch}/{currentTask.totalEpochs}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-500">정확도</div>
                      <div className="text-lg font-bold text-green-600">
                        {(currentTask.currentMetrics.accuracy * 100).toFixed(1)}
                        %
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
                        {(
                          currentTask.currentMetrics.val_accuracy * 100
                        ).toFixed(1)}
                        %
                      </div>
                    </div>
                  </div>

                  {/* 시간 정보 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-sm text-blue-600">경과 시간</div>
                      <div className="text-lg font-bold text-blue-800">
                        {currentTask.elapsedTime
                          ? formatDuration(currentTask.elapsedTime)
                          : "0m 0s"}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-sm text-green-600">
                        예상 남은 시간
                      </div>
                      <div className="text-lg font-bold text-green-800">
                        {currentTask.estimatedTimeRemaining &&
                        currentTask.status === "running"
                          ? formatDuration(currentTask.estimatedTimeRemaining)
                          : "계산 중..."}
                      </div>
                    </div>
                  </div>

                  {/* 실시간 로그 */}
                  <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-green-300">학습 로그</span>
                      <span className="text-xs text-gray-400">
                        최근 20개 항목
                      </span>
                    </div>
                    {currentTask.logs?.map((log, index) => (
                      <div key={index} className="mb-1">
                        {log}
                      </div>
                    ))}
                    {(!currentTask.logs || currentTask.logs.length === 0) && (
                      <div className="text-gray-500">로그 대기 중...</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 결과 분석 탭 */}
          {activeTab === "results" && (
            <div className="space-y-6">
              {/* 완료된 학습 결과 리스트 */}
              {completedTasks.length > 0 ? (
                <>
                  {/* 결과 리스트 */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">
                      ✅ 완료된 학습 결과
                    </h3>
                    <div className="space-y-4">
                      {completedTasks.map((task) => (
                        <div
                          key={task.taskId}
                          className={`border rounded-lg p-4 cursor-pointer transition-all ${
                            selectedResultId === task.taskId
                              ? "border-green-500 bg-green-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          onClick={() => setSelectedResultId(task.taskId)}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <h4 className="font-semibold">{task.name}</h4>
                              <div className="text-sm text-gray-500">
                                완료: {task.endTime?.toLocaleString()} •
                                학습시간: {formatDuration(task.elapsedTime)}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600">
                                {(task.currentMetrics.accuracy * 100).toFixed(
                                  1,
                                )}
                                %
                              </div>
                              <div className="text-xs text-gray-500">
                                정확도
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
                            <div>
                              <span className="font-medium">모델:</span>{" "}
                              {
                                mlModels
                                  .find((m) => m.id === task.model)
                                  ?.name.split(" ")[0]
                              }
                            </div>
                            <div>
                              <span className="font-medium">검증 정확도:</span>{" "}
                              {(task.currentMetrics.val_accuracy * 100).toFixed(
                                1,
                              )}
                              %
                            </div>
                            <div>
                              <span className="font-medium">손실:</span>{" "}
                              {task.currentMetrics.loss.toFixed(4)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 선택된 결과 상세 보기 */}
                  {selectedResultId &&
                    (() => {
                      const selectedTask = completedTasks.find(
                        (task) => task.taskId === selectedResultId,
                      );
                      if (!selectedTask) return null;

                      return (
                        <>
                          {/* 최종 성과 요약 */}
                          <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">
                              🎉 {selectedTask.name} - 상세 결과
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                              <div className="text-center p-4 bg-green-50 rounded-lg">
                                <div className="text-sm text-green-600">
                                  최종 정확도
                                </div>
                                <div className="text-2xl font-bold text-green-700">
                                  {(
                                    selectedTask.currentMetrics.accuracy * 100
                                  ).toFixed(1)}
                                  %
                                </div>
                              </div>
                              <div className="text-center p-4 bg-blue-50 rounded-lg">
                                <div className="text-sm text-blue-600">
                                  검증 정확도
                                </div>
                                <div className="text-2xl font-bold text-blue-700">
                                  {(
                                    selectedTask.currentMetrics.val_accuracy *
                                    100
                                  ).toFixed(1)}
                                  %
                                </div>
                              </div>
                              <div className="text-center p-4 bg-purple-50 rounded-lg">
                                <div className="text-sm text-purple-600">
                                  최종 손실
                                </div>
                                <div className="text-2xl font-bold text-purple-700">
                                  {selectedTask.currentMetrics.loss.toFixed(4)}
                                </div>
                              </div>
                              <div className="text-center p-4 bg-orange-50 rounded-lg">
                                <div className="text-sm text-orange-600">
                                  총 학습 시간
                                </div>
                                <div className="text-2xl font-bold text-orange-700">
                                  {formatDuration(selectedTask.elapsedTime)}
                                </div>
                              </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-semibold mb-2">학습 요약</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p>
                                    <strong>모델:</strong>{" "}
                                    {
                                      mlModels.find(
                                        (m) => m.id === selectedTask.model,
                                      )?.name
                                    }
                                  </p>
                                  <p>
                                    <strong>총 Epoch:</strong>{" "}
                                    {selectedTask.totalEpochs}
                                  </p>
                                  <p>
                                    <strong>학습 특성:</strong>{" "}
                                    {selectedTask.selectedColumns.length}개
                                  </p>
                                  <p>
                                    <strong>Task ID:</strong>{" "}
                                    {selectedTask.taskId}
                                  </p>
                                </div>
                                <div>
                                  <p>
                                    <strong>타겟 변수:</strong>{" "}
                                    {selectedTask.targetColumn}
                                  </p>
                                  <p>
                                    <strong>테스트 비율:</strong>{" "}
                                    {(
                                      selectedTask.trainingConfig.testSize * 100
                                    ).toFixed(0)}
                                    %
                                  </p>
                                  <p>
                                    <strong>교차 검증:</strong>{" "}
                                    {
                                      selectedTask.trainingConfig
                                        .crossValidation
                                    }
                                    -Fold
                                  </p>
                                  <p>
                                    <strong>완료 시간:</strong>{" "}
                                    {selectedTask.endTime?.toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* 성과 메트릭 차트 */}
                          <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">
                              📊 학습 곡선
                            </h3>
                            <div className="h-64">
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                  data={[
                                    {
                                      epoch: 0,
                                      accuracy: 0.65,
                                      val_accuracy: 0.62,
                                      loss: 0.85,
                                      val_loss: 0.88,
                                    },
                                    {
                                      epoch: 10,
                                      accuracy: 0.75,
                                      val_accuracy: 0.71,
                                      loss: 0.65,
                                      val_loss: 0.72,
                                    },
                                    {
                                      epoch: 20,
                                      accuracy: 0.85,
                                      val_accuracy: 0.81,
                                      loss: 0.45,
                                      val_loss: 0.52,
                                    },
                                    {
                                      epoch: 30,
                                      accuracy: 0.9,
                                      val_accuracy: 0.87,
                                      loss: 0.3,
                                      val_loss: 0.38,
                                    },
                                    {
                                      epoch: 40,
                                      accuracy: 0.93,
                                      val_accuracy: 0.89,
                                      loss: 0.2,
                                      val_loss: 0.28,
                                    },
                                    {
                                      epoch: 50,
                                      accuracy:
                                        selectedTask.currentMetrics.accuracy,
                                      val_accuracy:
                                        selectedTask.currentMetrics
                                          .val_accuracy,
                                      loss: selectedTask.currentMetrics.loss,
                                      val_loss:
                                        selectedTask.currentMetrics.val_loss,
                                    },
                                  ]}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="epoch" />
                                  <YAxis />
                                  <Tooltip />
                                  <Legend />
                                  <Line
                                    type="monotone"
                                    dataKey="accuracy"
                                    stroke="#10b981"
                                    name="훈련 정확도"
                                  />
                                  <Line
                                    type="monotone"
                                    dataKey="val_accuracy"
                                    stroke="#3b82f6"
                                    name="검증 정확도"
                                  />
                                </LineChart>
                              </ResponsiveContainer>
                            </div>
                          </div>

                          {/* 특성 중요도 */}
                          <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">
                              🔍 특성 중요도
                            </h3>
                            <div className="space-y-3">
                              {selectedTask.selectedColumns
                                .slice(0, 8)
                                .map((col, index) => {
                                  const importance = Math.random() * 0.8 + 0.1; // 0.1-0.9 랜덤 중요도
                                  return (
                                    <div
                                      key={col}
                                      className="flex items-center"
                                    >
                                      <div className="w-32 text-sm font-medium text-gray-700 truncate">
                                        {col}
                                      </div>
                                      <div className="flex-1 mx-4">
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                          <div
                                            className="bg-blue-600 h-2 rounded-full"
                                            style={{
                                              width: `${importance * 100}%`,
                                            }}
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
                      );
                    })()}
                </>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-600 text-xl">⏳</span>
                    <div>
                      <h3 className="font-semibold text-yellow-800">
                        완료된 학습 결과가 없습니다
                      </h3>
                      <p className="text-sm text-yellow-700">
                        모델 학습을 완료하면 여기에 결과가 표시됩니다.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

ProjectDetailPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default ProjectDetailPage;
