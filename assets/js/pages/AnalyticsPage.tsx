import React from "react";
import SideLayout from "../components/side_layouts";
import { router } from "@inertiajs/react";

const AnalyticsPage = () => {
  // 완료된 분석 리스트 (mock data)
  const completedAnalyses = [
    {
      id: "1",
      title: "2024년 UNDP 프로젝트 그린워싱 분석",
      model_name: "Random Forest Classifier",
      created_at: "2024-01-15T09:30:00",
      status: "completed",
      accuracy: 0.94,
      projects_analyzed: 107404,
      high_risk_found: 962,
      medium_risk_found: 8728,
      insights_count: 5,
      duration: "2시간 15분",
    },
    {
      id: "2",
      title: "아시아 지역 기후변화 프로젝트 패턴 분석",
      model_name: "XGBoost Classifier",
      created_at: "2024-01-12T14:22:00",
      status: "completed",
      accuracy: 0.91,
      projects_analyzed: 45230,
      high_risk_found: 420,
      medium_risk_found: 3201,
      insights_count: 7,
      duration: "1시간 42분",
    },
    {
      id: "3",
      title: "유럽 국가별 그린워싱 위험도 평가",
      model_name: "Logistic Regression",
      created_at: "2024-01-10T11:15:00",
      status: "completed",
      accuracy: 0.87,
      projects_analyzed: 32156,
      high_risk_found: 285,
      medium_risk_found: 2847,
      insights_count: 4,
      duration: "58분",
    },
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("ko-KR");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          📊 그린워싱 분석 리포트
        </h1>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => router.get("/analytics/new/detail")}
        >
          새 분석 시작
        </button>
      </div>

      {/* 분석 카드 그리드 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* 완료된 분석 카드 */}
        {completedAnalyses.map((analysis) => (
          <div
            key={analysis.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-green-500"
            onClick={() => router.get(`/analytics/${analysis.id}/detail`)}
          >
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {analysis.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  {analysis.model_name}
                </p>
              </div>

              <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg mb-4">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                    완료
                  </span>
                  <span className="text-sm text-gray-600">
                    {analysis.insights_count}개 인사이트
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{formatDate(analysis.created_at)}</span>
                <span>
                  {analysis.projects_analyzed.toLocaleString()}개 프로젝트
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 분석이 없는 경우 */}
      {completedAnalyses.length === 0 && (
        <div className="bg-gray-50 border border-gray-200 p-8 rounded-lg text-center">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            분석 결과가 없습니다
          </h3>
          <p className="text-gray-600 mb-4">
            새로운 분석을 시작하여 그린워싱 패턴을 탐지해보세요.
          </p>
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            onClick={() => router.get("/analytics/new/detail")}
          >
            첫 번째 분석 시작하기
          </button>
        </div>
      )}
    </div>
  );
};

AnalyticsPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default AnalyticsPage;
