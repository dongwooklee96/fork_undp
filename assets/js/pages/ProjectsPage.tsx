import React, { useState } from "react";
import { createPortal } from "react-dom";
import SideLayout from "../components/side_layouts";
import { router, usePage } from "@inertiajs/react";
import { FieldError } from "../components/field_error";

interface ProjectCategory {
  id: number;
  name: string;
}

interface Project {
  id: number;
  project_name: string;
  project_description: string;
  project_budget: number;
  project_status: string;
  user_id: number;
  project_category_id: number;
  category_name: string | null;
  inserted_at: string;
  updated_at: string;
}

interface Props {
  projectCategories?: ProjectCategory[];
  projects?: Project[];
  errors?: Record<string, string>;
}

export const ProjectsPage = (props: Props) => {
  const { errors, projects, projectCategories } = usePage().props as any;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    project_name: "",
    project_description: "",
    project_budget: "",
    project_category_id: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    router.post("/projects/create", formData, {
      onSuccess: () => {
        setIsModalOpen(false);
        setFormData({
          project_name: "",
          project_description: "",
          project_budget: "",
          project_category_id: "",
        });
      },
      onError: (errors) => {
        console.error("Form submission errors:", errors);
      },
    });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      project_name: "",
      project_description: "",
      project_budget: "",
      project_category_id: "",
    });
  };

  const getCategoryById = (categoryId: number): ProjectCategory | null => {
    if (!projectCategories) return null;
    return projectCategories.find(category => category.id === categoryId) || null;
  };

  const getCategoryColor = (categoryId: number): string => {
    const colors = [
      "bg-green-100 text-green-800",
      "bg-blue-100 text-blue-800", 
      "bg-purple-100 text-purple-800",
      "bg-orange-100 text-orange-800",
      "bg-pink-100 text-pink-800",
      "bg-indigo-100 text-indigo-800"
    ];
    return colors[categoryId % colors.length] || "bg-gray-100 text-gray-800";
  };


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          🌱 그린워싱 분석 프로젝트
        </h1>
        <button
          onClick={() => {
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          프로젝트 생성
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
        </div>
      </div>

      {/* 그린워싱 분석 프로젝트 목록 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects &&
          projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => router.get(`/projects/${project.id}/detail`)}
            >
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {project.project_name}
                    </h3>
                    {(() => {
                      const category = getCategoryById(project.project_category_id);
                      if (category) {
                        return (
                          <span className={`px-2 py-1 text-xs ${getCategoryColor(category.id)} rounded-full`}>
                            {category.name}
                          </span>
                        );
                      }
                      return project.category_name && (
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                          {project.category_name}
                        </span>
                      );
                    })()}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">
                  {project.project_description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">예산:</span>
                    <span className="font-medium">
                      ${project.project_budget?.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">상태:</span>
                    <span
                      className={`font-medium ${
                        project.project_status === "active"
                          ? "text-green-600"
                          : project.project_status === "completed"
                            ? "text-blue-600"
                            : project.project_status === "paused"
                              ? "text-yellow-600"
                              : "text-red-600"
                      }`}
                    >
                      {project.project_status === "active"
                        ? "진행중"
                        : project.project_status === "completed"
                          ? "완료"
                          : project.project_status === "paused"
                            ? "일시정지"
                            : "취소됨"}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-gray-500">
                  <span>
                    생성일: {new Date(project.inserted_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* 프로젝트 생성 모달 */}
      {isModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
            style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
            onClick={closeModal}
          >
            <div
              className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  새 프로젝트 생성
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="project_name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    프로젝트명 *
                  </label>
                  <input
                    type="text"
                    id="project_name"
                    name="project_name"
                    value={formData.project_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                    placeholder="프로젝트명을 입력하세요"
                  />
                  <FieldError error={errors?.project_name} />
                </div>

                <div>
                  <label
                    htmlFor="project_category_id"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    카테고리 *
                  </label>
                  <select
                    id="project_category_id"
                    name="project_category_id"
                    value={formData.project_category_id}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                  >
                    <option value="">카테고리를 선택하세요</option>
                    {projectCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <FieldError error={errors?.project_category_id} />
                </div>

                <div>
                  <label
                    htmlFor="project_description"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    설명 *
                  </label>
                  <textarea
                    id="project_description"
                    name="project_description"
                    value={formData.project_description}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                    placeholder="프로젝트 설명을 입력하세요"
                  />
                  <FieldError error={errors?.project_description} />
                </div>

                <div>
                  <label
                    htmlFor="project_budget"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    예산 *
                  </label>
                  <input
                    type="number"
                    id="project_budget"
                    name="project_budget"
                    value={formData.project_budget}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                    placeholder="500000.00"
                  />
                  <FieldError error={errors?.project_budget} />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    생성
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

ProjectsPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default ProjectsPage;
