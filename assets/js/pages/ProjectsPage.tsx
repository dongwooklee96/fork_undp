import React from "react";
import SideLayout from "../components/side_layouts";

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      name: "깨끗한 물 공급 프로젝트",
      description: "아프리카 지역에 깨끗한 식수를 공급하는 프로젝트",
      sdg: "SDG 6",
      status: "진행중",
      progress: 75,
      startDate: "2024-01-15",
      endDate: "2024-12-31",
      budget: "$500,000",
      manager: "김철수",
    },
    {
      id: 2,
      name: "재생에너지 보급 사업",
      description: "태양광 패널을 통한 지속가능한 에너지 공급",
      sdg: "SDG 7",
      status: "진행중",
      progress: 45,
      startDate: "2024-03-01",
      endDate: "2025-02-28",
      budget: "$1,200,000",
      manager: "이영희",
    },
    {
      id: 3,
      name: "교육 평등 프로그램",
      description: "모든 아이들에게 평등한 교육 기회 제공",
      sdg: "SDG 4",
      status: "검토중",
      progress: 90,
      startDate: "2023-09-01",
      endDate: "2024-08-31",
      budget: "$300,000",
      manager: "박민수",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">프로젝트 관리</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          새 프로젝트 추가
        </button>
      </div>

      {/* 필터 및 검색 */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="프로젝트 검색..."
            className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <div className="relative">
            <select
              className="px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white w-full"
              style={{
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
              }}
            >
              <option value="">모든 상태</option>
              <option value="진행중">진행중</option>
              <option value="완료">완료</option>
              <option value="검토중">검토중</option>
            </select>
          </div>
          <div className="relative">
            <select
              className="px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white w-full"
              style={{
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
              }}
            >
              <option value="">모든 SDG</option>
              <option value="SDG 1">SDG 1 - 빈곤퇴치</option>
              <option value="SDG 2">SDG 2 - 기아종식</option>
              <option value="SDG 3">SDG 3 - 건강과 웰빙</option>
              <option value="SDG 4">SDG 4 - 양질의 교육</option>
              <option value="SDG 5">SDG 5 - 성평등</option>
              <option value="SDG 6">SDG 6 - 깨끗한 물과 위생</option>
              <option value="SDG 7">SDG 7 - 깨끗한 에너지</option>
            </select>
          </div>
        </div>
      </div>

      {/* 프로젝트 카드 목록 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {project.name}
                </h3>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded ${
                    project.status === "진행중"
                      ? "bg-green-100 text-green-700"
                      : project.status === "완료"
                        ? "bg-blue-100 text-blue-700"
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
                  <span className="text-gray-500">예산:</span>
                  <span className="font-medium">{project.budget}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">담당자:</span>
                  <span className="font-medium">{project.manager}</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">진행률</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between text-xs text-gray-500">
                <span>시작: {project.startDate}</span>
                <span>종료: {project.endDate}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button className="w-full px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  상세 보기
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
