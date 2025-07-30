import React from "react";
import SideLayout from "../components/side_layouts";
import { router } from "@inertiajs/react";

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      name: "아프리카 물 공급 프로젝트 분석",
      description: "아프리카 지역 물 공급 사업의 그린워싱 위험도 분석",
      sdg: "SDG 6",
      status: "분석중",
      progress: 75,
      startDate: "2024-01-15",
      endDate: "2024-12-31",
      budget: "$500,000",
      manager: "김철수",
      riskLevel: "낮음",
      riskScore: 2.1,
    },
    {
      id: 2,
      name: "태양광 에너지 사업 분석",
      description: "태양광 패널 보급 사업의 그린워싱 패턴 분석",
      sdg: "SDG 7",
      status: "위험탐지",
      progress: 45,
      startDate: "2024-03-01",
      endDate: "2025-02-28",
      budget: "$1,200,000",
      manager: "이영희",
      riskLevel: "높음",
      riskScore: 3.8,
    },
    {
      id: 3,
      name: "교육 기회 확대 프로그램 분석",
      description: "교육 평등 프로그램의 그린워싱 위험 요소 검토",
      sdg: "SDG 4",
      status: "분석완료",
      progress: 90,
      startDate: "2023-09-01",
      endDate: "2024-08-31",
      budget: "$300,000",
      manager: "박민수",
      riskLevel: "보통",
      riskScore: 2.5,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">🌱 그린워싱 분석 프로젝트</h1>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          새 분석 프로젝트 생성
        </button>
      </div>

      {/* 필터 및 검색 */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="분석 프로젝트 검색..."
            className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
          />
          <div className="relative">
            <select
              className="px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 bg-white w-full"
              style={{
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
              }}
            >
              <option value="">모든 상태</option>
              <option value="분석중">분석중</option>
              <option value="분석완료">분석완료</option>
              <option value="검토중">검토중</option>
              <option value="위험탐지">위험탐지</option>
            </select>
          </div>
          <div className="relative">
            <select
              className="px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 bg-white w-full"
              style={{
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
              }}
            >
              <option value="">모든 위험도</option>
              <option value="낮음">낮음 (1-2점)</option>
              <option value="보통">보통 (2-3점)</option>
              <option value="높음">높음 (3-4점)</option>
              <option value="매우높음">매우 높음 (4-5점)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 그린워싱 분석 프로젝트 목록 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => router.get(`/projects/${project.id}/detail`)}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {project.name}
                </h3>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded ${
                    project.status === "분석중"
                      ? "bg-blue-100 text-blue-700"
                      : project.status === "분석완료"
                        ? "bg-green-100 text-green-700"
                        : project.status === "위험탐지"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-4">
                {project.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">SDG 목표:</span>
                  <span className="font-medium">{project.sdg}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">위험도:</span>
                  <span className={`font-medium ${
                    project.riskLevel === "높음" || project.riskLevel === "매우높음"
                      ? "text-red-600"
                      : project.riskLevel === "보통"
                        ? "text-yellow-600"
                        : "text-green-600"
                  }`}>
                    {project.riskLevel} ({project.riskScore})
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">분석 담당자:</span>
                  <span className="font-medium">{project.manager}</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">분석 진행률</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      project.status === "위험탐지"
                        ? "bg-red-600"
                        : project.status === "분석완료"
                          ? "bg-green-600"
                          : "bg-blue-600"
                    }`}
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between text-xs text-gray-500">
                <span>분석 시작: {project.startDate}</span>
                <span>완료 예정: {project.endDate}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button 
                  className="w-full px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    router.get(`/projects/${project.id}/detail`);
                  }}
                >
                  분석 결과 보기
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

ProjectsPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default ProjectsPage;
