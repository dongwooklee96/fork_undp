import React from "react";
import SideLayout from "../components/side_layouts";

const DashBoardPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">대시보드</h1>
        <p className="text-gray-600">마지막 업데이트: 2024년 12월 26일</p>
      </div>

      {/* 주요 지표 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">총 프로젝트</h3>
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">156</p>
          <p className="text-sm text-green-600 mt-2">↑ 12% 증가</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">진행 중</h3>
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">45</p>
          <p className="text-sm text-gray-500 mt-2">28.8% 진행률</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">완료됨</h3>
            <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">89</p>
          <p className="text-sm text-blue-600 mt-2">이번 달 +15</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">대기 중</h3>
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">22</p>
          <p className="text-sm text-orange-600 mt-2">승인 대기</p>
        </div>
      </div>

      {/* 차트 및 상세 정보 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 프로젝트 진행 현황 차트 */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">월별 프로젝트 진행 현황</h3>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">차트 영역 (Chart.js 또는 Recharts 연동 예정)</p>
          </div>
        </div>

        {/* 최근 활동 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">최근 활동</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-800">새 프로젝트 생성</p>
                <p className="text-xs text-gray-500">SDG 목표 13 - 기후변화 대응</p>
                <p className="text-xs text-gray-400">2시간 전</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-800">프로젝트 완료</p>
                <p className="text-xs text-gray-500">빈곤 퇴치 이니셔티브</p>
                <p className="text-xs text-gray-400">5시간 전</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-800">보고서 생성</p>
                <p className="text-xs text-gray-500">2024 Q4 성과 보고서</p>
                <p className="text-xs text-gray-400">어제</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 프로젝트 목록 */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">진행 중인 프로젝트</h3>
          <button className="text-sm text-blue-600 hover:text-blue-800">전체 보기 →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">프로젝트명</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">SDG 목표</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">진행률</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">담당자</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">상태</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">깨끗한 물 공급 프로젝트</td>
                <td className="py-3 px-4 text-sm text-gray-600">SDG 6</td>
                <td className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">75%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">김철수</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded">진행중</span>
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">재생에너지 보급 사업</td>
                <td className="py-3 px-4 text-sm text-gray-600">SDG 7</td>
                <td className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '45%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">45%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">이영희</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded">진행중</span>
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">교육 평등 프로그램</td>
                <td className="py-3 px-4 text-sm text-gray-600">SDG 4</td>
                <td className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '90%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">90%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">박민수</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 text-xs font-medium text-yellow-700 bg-yellow-100 rounded">검토중</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

DashBoardPage.layout = (page) => <SideLayout>{page}</SideLayout>;

export default DashBoardPage;
