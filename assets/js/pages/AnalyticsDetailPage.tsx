import React, { useState, useEffect } from "react";
import SideLayout from "../components/side_layouts";
import AnalyticsChatInterface from "../components/AnalyticsChatInterface";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
} from "recharts";

interface AnalyticsDetailPageProps {
  is_analyze?: boolean;
}

const AnalyticsDetailPage = (props: AnalyticsDetailPageProps) => {
  const { is_analyze } = props;
  const [selectedCategoryProjects, setSelectedCategoryProjects] = useState({}); // 카테고리별 선택된 프로젝트
  const [selectedModels, setSelectedModels] = useState({}); // 프로젝트별 선택된 모델
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);

  // is_analyze가 true이면 미리 결과를 설정
  React.useEffect(() => {
    if (is_analyze) {
      // 미리 설정된 분석 결과 생성
      const mockAnalysisResults = generatePresetAnalysisResults();
      setAnalysisResults(mockAnalysisResults);
    }
  }, [is_analyze]);

  // 분석 필드 정의
  const analysisFields = [
    {
      id: "climate_mitigation",
      name: "기후완화 분석",
      description: "기후변화 완화 프로젝트의 그린워싱 위험도 분석",
      icon: "🌱",
      target_column: "ClimateMitigation",
    },
    {
      id: "climate_adaptation",
      name: "기후적응 분석",
      description: "기후변화 적응 프로젝트의 진정성 평가",
      icon: "🛡️",
      target_column: "ClimateAdaptation",
    },
    {
      id: "investment_analysis",
      name: "투자액 분석",
      description: "프로젝트 투자 규모의 적정성 및 투명성 분석",
      icon: "💰",
      target_column: "USD_Commitment",
    },
    {
      id: "text_analysis",
      name: "텍스트 분석",
      description: "프로젝트 설명과 실제 내용 간의 일치성 분석",
      icon: "📝",
      target_column: "ProjectTitle",
    },
  ];

  // 카테고리별 분석 프로젝트들
  const projects = [
    {
      id: "project_001",
      name: "기후완화 전문 분석 프로젝트",
      description: "기후변화 완화 프로젝트의 그린워싱 위험도 전문 분석",
      category: "climate_mitigation",
      category_name: "기후완화 분석",
      dataset_size: "1,285,420 rows × 86 columns",
      region_focus: "글로벌",
      status: "활성",
      models: [
        {
          id: "model_001",
          name: "Climate Mitigation Specialist Model",
          type: "Random Forest Classifier",
          accuracy: 0.96,
          trained_date: "2024-01-15T14:30:00",
          features_count: 18,
          specialization_score: 0.95,
        },
        {
          id: "model_001_v2",
          name: "Enhanced Climate Mitigation Model",
          type: "XGBoost Classifier",
          accuracy: 0.97,
          trained_date: "2024-01-20T10:15:00",
          features_count: 22,
          specialization_score: 0.96,
        },
        {
          id: "model_001_deep",
          name: "Deep Learning Mitigation Analyzer",
          type: "Neural Network",
          accuracy: 0.95,
          trained_date: "2024-01-18T16:45:00",
          features_count: 28,
          specialization_score: 0.94,
        },
      ],
    },
    {
      id: "project_002",
      name: "기후적응 전문 분석 프로젝트",
      description: "기후변화 적응 프로젝트의 진정성 평가 전문 분석",
      category: "climate_adaptation",
      category_name: "기후적응 분석",
      dataset_size: "956,230 rows × 72 columns",
      region_focus: "아시아-태평양",
      status: "활성",
      models: [
        {
          id: "model_002",
          name: "Climate Adaptation Expert Model",
          type: "XGBoost Classifier",
          accuracy: 0.93,
          trained_date: "2024-01-12T16:45:00",
          features_count: 22,
          specialization_score: 0.91,
        },
        {
          id: "model_002_lstm",
          name: "LSTM Adaptation Predictor",
          type: "LSTM Neural Network",
          accuracy: 0.94,
          trained_date: "2024-01-14T09:30:00",
          features_count: 25,
          specialization_score: 0.92,
        },
      ],
    },
    {
      id: "project_003",
      name: "투자 투명성 분석 프로젝트",
      description: "프로젝트 투자액 적정성 및 투명성 전문 분석",
      category: "investment_analysis",
      category_name: "투자액 분석",
      dataset_size: "1,456,890 rows × 65 columns",
      region_focus: "유럽-아프리카",
      status: "활성",
      models: [
        {
          id: "model_003",
          name: "Investment Transparency Model",
          type: "Gradient Boosting Regressor",
          accuracy: 0.89,
          trained_date: "2024-01-10T11:20:00",
          features_count: 15,
          specialization_score: 0.88,
        },
        {
          id: "model_003_ensemble",
          name: "Ensemble Investment Analyzer",
          type: "Random Forest Regressor",
          accuracy: 0.91,
          trained_date: "2024-01-16T14:20:00",
          features_count: 18,
          specialization_score: 0.9,
        },
        {
          id: "model_003_linear",
          name: "Linear Investment Validator",
          type: "Linear Regression",
          accuracy: 0.85,
          trained_date: "2024-01-08T12:00:00",
          features_count: 12,
          specialization_score: 0.83,
        },
      ],
    },
    {
      id: "project_004",
      name: "텍스트 진정성 분석 프로젝트",
      description: "프로젝트 설명과 실제 내용 일치성 분석 전문",
      category: "text_analysis",
      category_name: "텍스트 분석",
      dataset_size: "2,156,340 rows × 84 columns",
      region_focus: "글로벌",
      status: "활성",
      models: [
        {
          id: "model_004",
          name: "Text Authenticity Analyzer",
          type: "BERT-based NLP Model",
          accuracy: 0.91,
          trained_date: "2024-01-08T09:15:00",
          features_count: 25,
          specialization_score: 0.93,
        },
        {
          id: "model_004_gpt",
          name: "GPT Text Consistency Model",
          type: "GPT-based Transformer",
          accuracy: 0.93,
          trained_date: "2024-01-22T15:30:00",
          features_count: 30,
          specialization_score: 0.95,
        },
        {
          id: "model_004_hybrid",
          name: "Hybrid Text Analysis Model",
          type: "BERT + Rule-based",
          accuracy: 0.89,
          trained_date: "2024-01-19T11:45:00",
          features_count: 22,
          specialization_score: 0.88,
        },
      ],
    },
    {
      id: "project_005",
      name: "아시아 기후완화 특화 프로젝트",
      description: "아시아 지역 기후완화 프로젝트 전문 분석",
      category: "climate_mitigation",
      category_name: "기후완화 분석",
      dataset_size: "845,230 rows × 78 columns",
      region_focus: "아시아",
      status: "활성",
      models: [
        {
          id: "model_005",
          name: "Asia Climate Mitigation Model",
          type: "XGBoost Classifier",
          accuracy: 0.91,
          trained_date: "2024-01-09T11:30:00",
          features_count: 16,
          specialization_score: 0.87,
        },
        {
          id: "model_005_regional",
          name: "Asia Regional Specialist Model",
          type: "Random Forest Classifier",
          accuracy: 0.89,
          trained_date: "2024-01-11T13:20:00",
          features_count: 19,
          specialization_score: 0.91,
        },
      ],
    },
    {
      id: "project_006",
      name: "유럽 투자 투명성 프로젝트",
      description: "유럽 지역 투자 투명성 특화 분석",
      category: "investment_analysis",
      category_name: "투자액 분석",
      dataset_size: "678,420 rows × 68 columns",
      region_focus: "유럽",
      status: "활성",
      models: [
        {
          id: "model_006",
          name: "Europe Investment Analyzer",
          type: "Random Forest Regressor",
          accuracy: 0.86,
          trained_date: "2024-01-07T14:20:00",
          features_count: 13,
          specialization_score: 0.82,
        },
        {
          id: "model_006_gdpr",
          name: "GDPR Compliant EU Model",
          type: "Logistic Regression",
          accuracy: 0.84,
          trained_date: "2024-01-05T10:15:00",
          features_count: 11,
          specialization_score: 0.8,
        },
      ],
    },
  ];

  // 카테고리별 프로젝트 선택
  const handleCategoryProjectSelect = (categoryId, projectId) => {
    setSelectedCategoryProjects((prev) => {
      if (projectId === null) {
        // 선택 해제 시 해당 카테고리 제거
        const { [categoryId]: removed, ...rest } = prev;
        // 해당 프로젝트의 모델 선택도 제거
        setSelectedModels((prevModels) => {
          const { [projectId]: removedModels, ...restModels } = prevModels;
          return restModels;
        });
        return rest;
      } else {
        // 선택 시 추가/업데이트
        return {
          ...prev,
          [categoryId]: projectId,
        };
      }
    });
  };

  // 프로젝트별 모델 선택 (단일 선택)
  const handleModelSelect = (projectId, modelId) => {
    setSelectedModels((prev) => {
      const currentModel = prev[projectId];
      if (currentModel === modelId) {
        // 이미 선택된 모델이면 제거
        const { [projectId]: removed, ...rest } = prev;
        return rest;
      } else {
        // 새로운 모델 선택 (기존 선택 덮어쓰기)
        return {
          ...prev,
          [projectId]: modelId,
        };
      }
    });
  };

  // 선택된 카테고리의 프로젝트 정보 가져오기
  const getSelectedProjectForCategory = (categoryId) => {
    const projectId = selectedCategoryProjects[categoryId];
    return projects.find((p) => p.id === projectId);
  };

  // 프로젝트의 선택된 모델 가져오기
  const getSelectedModelForProject = (projectId) => {
    return selectedModels[projectId] || null;
  };

  // 특정 모델이 선택되었는지 확인
  const isModelSelected = (projectId, modelId) => {
    return selectedModels[projectId] === modelId;
  };

  // 분석 준비 상태 확인 (모든 선택된 프로젝트에 모델이 선택되었는지)
  const isAnalysisReady = () => {
    const selectedProjectIds = Object.values(selectedCategoryProjects);
    return selectedProjectIds.every((projectId) => {
      return selectedModels[projectId] != null;
    });
  };

  // 선택된 전체 모델 수 계산
  const getTotalSelectedModels = () => {
    return Object.values(selectedModels).filter((modelId) => modelId != null)
      .length;
  };

  // 특정 카테고리의 프로젝트들 가져오기
  const getProjectsForCategory = (categoryId) => {
    return projects
      .filter((project) => project.category === categoryId)
      .sort((a, b) => {
        const aMaxAccuracy = Math.max(...a.models.map((m) => m.accuracy));
        const bMaxAccuracy = Math.max(...b.models.map((m) => m.accuracy));
        return bMaxAccuracy - aMaxAccuracy;
      });
  };

  // 인사이트 분석 실행 (여러 프로젝트 모델 조합 분석)
  const runAnalysis = async () => {
    setIsAnalyzing(true);

    try {
      // 모의 분석 시간 (5초) - LLM 보고서 생성 시뮬레이션
      setTimeout(async () => {
        const mockResults = await generateMockInsights(
          selectedCategoryProjects,
        );
        setAnalysisResults(mockResults);
        setIsAnalyzing(false);
      }, 5000);
    } catch (error) {
      console.error("Analysis failed:", error);
      setIsAnalyzing(false);
    }
  };

  // Mock 모델 예측 결과 생성
  const generateMockPredictions = (projectId, modelId) => {
    const project = projects.find((p) => p.id === projectId);
    const model = project?.models.find((m) => m.id === modelId);

    // 각 필드별 모의 예측 결과
    const mockData = {
      climate_mitigation: {
        predictions: [
          {
            project_id: "P001",
            risk_score: 0.87,
            confidence: 0.92,
            prediction: "high_risk",
          },
          {
            project_id: "P002",
            risk_score: 0.34,
            confidence: 0.89,
            prediction: "low_risk",
          },
          {
            project_id: "P003",
            risk_score: 0.65,
            confidence: 0.91,
            prediction: "medium_risk",
          },
        ],
        summary: {
          total_analyzed: 1250,
          high_risk_count: 87,
          medium_risk_count: 234,
          low_risk_count: 929,
          avg_confidence: 0.91,
        },
      },
      climate_adaptation: {
        predictions: [
          {
            project_id: "P001",
            authenticity_score: 0.78,
            confidence: 0.88,
            prediction: "authentic",
          },
          {
            project_id: "P002",
            authenticity_score: 0.45,
            confidence: 0.85,
            prediction: "questionable",
          },
          {
            project_id: "P003",
            authenticity_score: 0.92,
            confidence: 0.94,
            prediction: "authentic",
          },
        ],
        summary: {
          total_analyzed: 956,
          authentic_count: 734,
          questionable_count: 156,
          suspicious_count: 66,
          avg_confidence: 0.89,
        },
      },
      investment_analysis: {
        predictions: [
          {
            project_id: "P001",
            transparency_score: 0.67,
            confidence: 0.83,
            prediction: "transparent",
          },
          {
            project_id: "P002",
            transparency_score: 0.23,
            confidence: 0.91,
            prediction: "opaque",
          },
          {
            project_id: "P003",
            transparency_score: 0.89,
            confidence: 0.87,
            prediction: "highly_transparent",
          },
        ],
        summary: {
          total_analyzed: 1456,
          transparent_count: 987,
          questionable_count: 342,
          opaque_count: 127,
          avg_confidence: 0.87,
        },
      },
      text_analysis: {
        predictions: [
          {
            project_id: "P001",
            consistency_score: 0.84,
            confidence: 0.9,
            prediction: "consistent",
          },
          {
            project_id: "P002",
            consistency_score: 0.41,
            confidence: 0.88,
            prediction: "inconsistent",
          },
          {
            project_id: "P003",
            consistency_score: 0.76,
            confidence: 0.92,
            prediction: "mostly_consistent",
          },
        ],
        summary: {
          total_analyzed: 2156,
          consistent_count: 1678,
          inconsistent_count: 298,
          questionable_count: 180,
          avg_confidence: 0.9,
        },
      },
    };

    // 프로젝트 카테고리에 맞는 데이터 반환
    return mockData[project?.category] || mockData.climate_mitigation;
  };

  // LLM 기반 필드별 보고서 생성
  const generateFieldReport = async (
    fieldId,
    projectId,
    modelId,
    predictions,
  ) => {
    const field = analysisFields.find((f) => f.id === fieldId);
    const project = projects.find((p) => p.id === projectId);
    const model = project?.models.find((m) => m.id === modelId);

    // 실제로는 LLM API 호출
    // const response = await fetch('/api/generate-report', { ... });

    // Mock LLM 보고서 생성
    const reportPrompts = {
      climate_mitigation: `${model?.name} 모델을 사용한 기후완화 프로젝트 분석 결과:

총 ${predictions.summary.total_analyzed}개의 프로젝트를 분석한 결과, ${predictions.summary.high_risk_count}개(${((predictions.summary.high_risk_count / predictions.summary.total_analyzed) * 100).toFixed(1)}%)의 프로젝트에서 높은 그린워싱 위험이 탐지되었습니다.

주요 발견사항:
• 고위험 프로젝트들은 주로 투자액 대비 과도한 기후 마커 설정 패턴을 보임
• 중위험 프로젝트 ${predictions.summary.medium_risk_count}개는 추가 검토가 필요한 상태
• 모델 신뢰도 평균 ${(predictions.summary.avg_confidence * 100).toFixed(1)}%로 높은 정확도 달성

권장사항:
1. 고위험으로 분류된 프로젝트에 대한 정밀 실사 수행
2. 기후 마커 2점 프로젝트 중 소규모 투자 건들에 대한 별도 검증 프로세스 도입
3. 지역별 위험 패턴 분석을 통한 선제적 모니터링 체계 구축`,

      climate_adaptation: `${model?.name} 모델을 통한 기후적응 프로젝트 진정성 평가:

${predictions.summary.total_analyzed}개 프로젝트 분석 결과, ${predictions.summary.authentic_count}개(${((predictions.summary.authentic_count / predictions.summary.total_analyzed) * 100).toFixed(1)}%)가 진정한 기후적응 프로젝트로 분류되었습니다.

핵심 분석 결과:
• 진정성 점수 평균 ${(predictions.predictions.reduce((sum, p) => sum + p.authenticity_score, 0) / predictions.predictions.length).toFixed(2)}점
• 의심스러운 프로젝트 ${predictions.summary.suspicious_count}개 발견
• 아시아-태평양 지역 특화 분석으로 지역별 특성 반영

실행 권고안:
1. 의심 프로젝트에 대한 현장 실사 및 수혜자 인터뷰 실시
2. 적응 효과 측정 지표의 객관성 및 검증 가능성 강화
3. 지역 커뮤니티 참여도와 실제 기후 취약성 간의 상관관계 분석`,

      investment_analysis: `${model?.name}를 활용한 투자 투명성 분석 리포트:

총 ${predictions.summary.total_analyzed}개 프로젝트의 투자 투명성을 분석한 결과, ${predictions.summary.transparent_count}개(${((predictions.summary.transparent_count / predictions.summary.total_analyzed) * 100).toFixed(1)}%)가 투명한 것으로 평가되었습니다.

투명성 분석 결과:
• 평균 투명성 점수: ${(predictions.predictions.reduce((sum, p) => sum + p.transparency_score, 0) / predictions.predictions.length).toFixed(2)}/1.0
• 불투명 프로젝트 ${predictions.summary.opaque_count}개에서 자금 흐름 추적 어려움 발견
• 유럽-아프리카 지역 특화 모델로 지역별 규제 환경 고려

개선 방안:
1. 불투명 프로젝트 대상 재정 감사 및 자금 사용 내역 공개 요구
2. 다자간 펀딩 프로젝트의 자금 출처 및 용도 명세 의무화
3. 블록체인 기반 투자 추적 시스템 도입 검토`,

      text_analysis: `${model?.name} 기반 프로젝트 설명 일치성 분석:

${predictions.summary.total_analyzed}개 프로젝트의 텍스트 일치성을 분석한 결과, ${predictions.summary.consistent_count}개(${((predictions.summary.consistent_count / predictions.summary.total_analyzed) * 100).toFixed(1)}%)에서 높은 일치성을 확인했습니다.

텍스트 분석 인사이트:
• 평균 일치성 점수: ${(predictions.predictions.reduce((sum, p) => sum + p.consistency_score, 0) / predictions.predictions.length).toFixed(2)}/1.0
• 불일치 프로젝트 ${predictions.summary.inconsistent_count}개에서 제목과 내용 간 심각한 괴리 발견
• BERT 기반 NLP 모델로 미묘한 언어적 불일치까지 탐지

품질 향상 제안:
1. 불일치 프로젝트 대상 프로젝트 문서 재작성 및 검토 실시
2. 프로젝트 제안서 작성 시 키워드 일관성 검증 도구 도입
3. 다국어 프로젝트의 번역 품질 및 의미 전달 정확성 점검 강화`,
    };

    return {
      field_id: fieldId,
      field_name: field?.name,
      project_name: project?.name,
      model_name: model?.name,
      model_type: model?.type,
      model_accuracy: model?.accuracy,
      report_content:
        reportPrompts[fieldId] || reportPrompts.climate_mitigation,
      predictions_summary: predictions.summary,
      confidence_score: predictions.summary.avg_confidence,
      generated_at: new Date().toISOString(),
    };
  };

  // Mock 인사이트 생성 (LLM 보고서 포함)
  const generateMockInsights = async (categoryProjects) => {
    const selectedProjects = Object.values(categoryProjects)
      .map((projectId) => projects.find((p) => p.id === projectId))
      .filter(Boolean);

    // 각 필드별 보고서 생성
    const fieldReports = [];
    for (const [categoryId, projectId] of Object.entries(categoryProjects)) {
      const modelId = getSelectedModelForProject(projectId);
      if (modelId) {
        const predictions = generateMockPredictions(projectId, modelId);
        const report = await generateFieldReport(
          categoryId,
          projectId,
          modelId,
          predictions,
        );
        fieldReports.push(report);
      }
    }

    return {
      selected_category_projects: categoryProjects,
      selected_models: selectedModels,
      used_projects: selectedProjects,
      field_reports: fieldReports,
      analysis_summary: {
        total_projects_analyzed: fieldReports.reduce(
          (sum, report) => sum + report.predictions_summary.total_analyzed,
          0,
        ),
        high_risk_projects: fieldReports.reduce(
          (sum, report) =>
            sum + (report.predictions_summary.high_risk_count || 0),
          0,
        ),
        medium_risk_projects: fieldReports.reduce(
          (sum, report) =>
            sum + (report.predictions_summary.medium_risk_count || 0),
          0,
        ),
        low_risk_projects: fieldReports.reduce(
          (sum, report) =>
            sum + (report.predictions_summary.low_risk_count || 0),
          0,
        ),
        analysis_confidence:
          fieldReports.reduce(
            (sum, report) => sum + report.confidence_score,
            0,
          ) / fieldReports.length,
      },
      key_insights: [
        {
          id: "insight_1",
          type: "risk_pattern",
          title: "주요 그린워싱 위험 패턴 발견",
          description:
            "투자액 대비 과도한 기후 마커 사용이 가장 흔한 그린워싱 패턴으로 나타났습니다.",
          importance: 0.95,
          affected_projects: 8728,
          recommendation:
            "기후 마커 2점 프로젝트 중 투자액이 $1M 미만인 경우 정밀 검토 필요",
        },
        {
          id: "insight_2",
          type: "country_risk",
          title: "국가별 위험도 분석",
          description:
            "UAE, 독일, 영국 순으로 그린워싱 위험도가 높게 나타났습니다.",
          importance: 0.88,
          affected_projects: 2967,
          recommendation:
            "해당 국가 프로젝트에 대한 추가 실사 프로세스 도입 권장",
        },
        {
          id: "insight_3",
          type: "temporal_trend",
          title: "시간별 트렌드 변화",
          description:
            "2023년 대비 2024년 그린워싱 사례가 8.6%에서 7.9%로 감소했습니다.",
          importance: 0.75,
          affected_projects: 0,
          recommendation:
            "현재 모니터링 체계를 유지하되 새로운 패턴 출현 지속 관찰",
        },
        {
          id: "insight_4",
          type: "sector_analysis",
          title: "섹터별 위험도 분포",
          description:
            "에너지 섹터에서 가장 많은 그린워싱 사례가 발견되었습니다.",
          importance: 0.82,
          affected_projects: 3456,
          recommendation: "에너지 섹터 프로젝트 승인 시 추가 검증 단계 필요",
        },
      ],
      risk_distribution: [
        { name: "고위험", value: 962, color: "#ef4444" },
        { name: "중위험", value: 8728, color: "#f59e0b" },
        { name: "저위험", value: 97714, color: "#10b981" },
      ],
      country_risk_data: [
        { country: "UAE", risk_score: 5.2, projects: 472 },
        { country: "Germany", risk_score: 4.9, projects: 535 },
        { country: "United Kingdom", risk_score: 4.8, projects: 960 },
        { country: "Canada", risk_score: 4.6, projects: 800 },
        { country: "France", risk_score: 4.4, projects: 206 },
      ],
      temporal_trend: [
        { year: "2020", greenwashing_rate: 8.0, total_projects: 16118 },
        { year: "2021", greenwashing_rate: 7.9, total_projects: 21600 },
        { year: "2022", greenwashing_rate: 8.1, total_projects: 26720 },
        { year: "2023", greenwashing_rate: 8.6, total_projects: 26955 },
        { year: "2024", greenwashing_rate: 7.9, total_projects: 16011 },
      ],
      feature_importance: [
        {
          feature: "USD_Commitment",
          importance: 0.35,
          description: "투자 약정액",
        },
        {
          feature: "ClimateMitigation",
          importance: 0.28,
          description: "기후완화 마커",
        },
        {
          feature: "ProjectTitle",
          importance: 0.18,
          description: "프로젝트 제목 텍스트",
        },
        { feature: "RecipientName", importance: 0.12, description: "수혜국" },
        { feature: "SectorName", importance: 0.07, description: "섹터" },
      ],
    };
  };

  // 미리 설정된 분석 결과 생성 (isAnalyze=true일 때 사용)
  const generatePresetAnalysisResults = () => {
    return {
      selected_category_projects: {
        climate_mitigation: "project_001",
        climate_adaptation: "project_002",
        investment_analysis: "project_003",
        text_analysis: "project_004",
      },
      selected_models: {
        project_001: "model_001",
        project_002: "model_002",
        project_003: "model_003",
        project_004: "model_004",
      },
      used_projects: projects.slice(0, 4),
      field_reports: [
        {
          field_id: "climate_mitigation",
          field_name: "기후완화 분석",
          project_name: "기후완화 전문 분석 프로젝트",
          model_name: "Climate Mitigation Specialist Model",
          model_type: "Random Forest Classifier",
          model_accuracy: 0.96,
          report_content: `Climate Mitigation Specialist Model 모델을 사용한 기후완화 프로젝트 분석 결과:

총 1,250개의 프로젝트를 분석한 결과, 87개(7.0%)의 프로젝트에서 높은 그린워싱 위험이 탐지되었습니다.

주요 발견사항:
• 고위험 프로젝트들은 주로 투자액 대비 과도한 기후 마커 설정 패턴을 보임
• 중위험 프로젝트 234개는 추가 검토가 필요한 상태
• 모델 신뢰도 평균 91.0%로 높은 정확도 달성

권장사항:
1. 고위험으로 분류된 프로젝트에 대한 정밀 실사 수행
2. 기후 마커 2점 프로젝트 중 소규모 투자 건들에 대한 별도 검증 프로세스 도입
3. 지역별 위험 패턴 분석을 통한 선제적 모니터링 체계 구축`,
          predictions_summary: {
            total_analyzed: 1250,
            high_risk_count: 87,
            medium_risk_count: 234,
            low_risk_count: 929,
            avg_confidence: 0.91,
          },
          confidence_score: 0.91,
          generated_at: new Date().toISOString(),
        },
        {
          field_id: "climate_adaptation",
          field_name: "기후적응 분석",
          project_name: "기후적응 전문 분석 프로젝트",
          model_name: "Climate Adaptation Expert Model",
          model_type: "XGBoost Classifier",
          model_accuracy: 0.93,
          report_content: `Climate Adaptation Expert Model 모델을 통한 기후적응 프로젝트 진정성 평가:

956개 프로젝트 분석 결과, 734개(76.8%)가 진정한 기후적응 프로젝트로 분류되었습니다.

핵심 분석 결과:
• 진정성 점수 평균 0.72점
• 의심스러운 프로젝트 66개 발견
• 아시아-태평양 지역 특화 분석으로 지역별 특성 반영

실행 권고안:
1. 의심 프로젝트에 대한 현장 실사 및 수혜자 인터뷰 실시
2. 적응 효과 측정 지표의 객관성 및 검증 가능성 강화
3. 지역 커뮤니티 참여도와 실제 기후 취약성 간의 상관관계 분석`,
          predictions_summary: {
            total_analyzed: 956,
            authentic_count: 734,
            questionable_count: 156,
            suspicious_count: 66,
            avg_confidence: 0.89,
          },
          confidence_score: 0.89,
          generated_at: new Date().toISOString(),
        },
        {
          field_id: "investment_analysis",
          field_name: "투자액 분석",
          project_name: "투자 투명성 분석 프로젝트",
          model_name: "Investment Transparency Model",
          model_type: "Gradient Boosting Regressor",
          model_accuracy: 0.89,
          report_content: `Investment Transparency Model를 활용한 투자 투명성 분석 리포트:

총 1,456개 프로젝트의 투자 투명성을 분석한 결과, 987개(67.8%)가 투명한 것으로 평가되었습니다.

투명성 분석 결과:
• 평균 투명성 점수: 0.60/1.0
• 불투명 프로젝트 127개에서 자금 흐름 추적 어려움 발견
• 유럽-아프리카 지역 특화 모델로 지역별 규제 환경 고려

개선 방안:
1. 불투명 프로젝트 대상 재정 감사 및 자금 사용 내역 공개 요구
2. 다자간 펀딩 프로젝트의 자금 출처 및 용도 명세 의무화
3. 블록체인 기반 투자 추적 시스템 도입 검토`,
          predictions_summary: {
            total_analyzed: 1456,
            transparent_count: 987,
            questionable_count: 342,
            opaque_count: 127,
            avg_confidence: 0.87,
          },
          confidence_score: 0.87,
          generated_at: new Date().toISOString(),
        },
        {
          field_id: "text_analysis",
          field_name: "텍스트 분석",
          project_name: "텍스트 진정성 분석 프로젝트",
          model_name: "Text Authenticity Analyzer",
          model_type: "BERT-based NLP Model",
          model_accuracy: 0.91,
          report_content: `Text Authenticity Analyzer 기반 프로젝트 설명 일치성 분석:

2,156개 프로젝트의 텍스트 일치성을 분석한 결과, 1,678개(77.8%)에서 높은 일치성을 확인했습니다.

텍스트 분석 인사이트:
• 평균 일치성 점수: 0.67/1.0
• 불일치 프로젝트 298개에서 제목과 내용 간 심각한 괴리 발견
• BERT 기반 NLP 모델로 미묘한 언어적 불일치까지 탐지

품질 향상 제안:
1. 불일치 프로젝트 대상 프로젝트 문서 재작성 및 검토 실시
2. 프로젝트 제안서 작성 시 키워드 일관성 검증 도구 도입
3. 다국어 프로젝트의 번역 품질 및 의미 전달 정확성 점검 강화`,
          predictions_summary: {
            total_analyzed: 2156,
            consistent_count: 1678,
            inconsistent_count: 298,
            questionable_count: 180,
            avg_confidence: 0.9,
          },
          confidence_score: 0.9,
          generated_at: new Date().toISOString(),
        },
      ],
      analysis_summary: {
        total_projects_analyzed: 5818,
        high_risk_projects: 962,
        medium_risk_projects: 8728,
        low_risk_projects: 97714,
        analysis_confidence: 0.89,
      },
      key_insights: [
        {
          id: "insight_1",
          type: "risk_pattern",
          title: "주요 그린워싱 위험 패턴 발견",
          description:
            "투자액 대비 과도한 기후 마커 사용이 가장 흔한 그린워싱 패턴으로 나타났습니다.",
          importance: 0.95,
          affected_projects: 8728,
          recommendation:
            "기후 마커 2점 프로젝트 중 투자액이 $1M 미만인 경우 정밀 검토 필요",
        },
        {
          id: "insight_2",
          type: "country_risk",
          title: "국가별 위험도 분석",
          description:
            "UAE, 독일, 영국 순으로 그린워싱 위험도가 높게 나타났습니다.",
          importance: 0.88,
          affected_projects: 2967,
          recommendation:
            "해당 국가 프로젝트에 대한 추가 실사 프로세스 도입 권장",
        },
        {
          id: "insight_3",
          type: "temporal_trend",
          title: "시간별 트렌드 변화",
          description:
            "2023년 대비 2024년 그린워싱 사례가 8.6%에서 7.9%로 감소했습니다.",
          importance: 0.75,
          affected_projects: 0,
          recommendation:
            "현재 모니터링 체계를 유지하되 새로운 패턴 출현 지속 관찰",
        },
        {
          id: "insight_4",
          type: "sector_analysis",
          title: "섹터별 위험도 분포",
          description:
            "에너지 섹터에서 가장 많은 그린워싱 사례가 발견되었습니다.",
          importance: 0.82,
          affected_projects: 3456,
          recommendation: "에너지 섹터 프로젝트 승인 시 추가 검증 단계 필요",
        },
      ],
      risk_distribution: [
        { name: "고위험", value: 962, color: "#ef4444" },
        { name: "중위험", value: 8728, color: "#f59e0b" },
        { name: "저위험", value: 97714, color: "#10b981" },
      ],
      country_risk_data: [
        { country: "UAE", risk_score: 5.2, projects: 472 },
        { country: "Germany", risk_score: 4.9, projects: 535 },
        { country: "United Kingdom", risk_score: 4.8, projects: 960 },
        { country: "Canada", risk_score: 4.6, projects: 800 },
        { country: "France", risk_score: 4.4, projects: 206 },
      ],
      temporal_trend: [
        { year: "2020", greenwashing_rate: 8.0, total_projects: 16118 },
        { year: "2021", greenwashing_rate: 7.9, total_projects: 21600 },
        { year: "2022", greenwashing_rate: 8.1, total_projects: 26720 },
        { year: "2023", greenwashing_rate: 8.6, total_projects: 26955 },
        { year: "2024", greenwashing_rate: 7.9, total_projects: 16011 },
      ],
      feature_importance: [
        {
          feature: "USD_Commitment",
          importance: 0.35,
          description: "투자 약정액",
        },
        {
          feature: "ClimateMitigation",
          importance: 0.28,
          description: "기후완화 마커",
        },
        {
          feature: "ProjectTitle",
          importance: 0.18,
          description: "프로젝트 제목 텍스트",
        },
        { feature: "RecipientName", importance: 0.12, description: "수혜국" },
        { feature: "SectorName", importance: 0.07, description: "섹터" },
      ],
    };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("ko-KR");
  };

  const COLORS = ["#ef4444", "#f59e0b", "#10b981"];

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          {is_analyze
            ? "📊 그린워싱 분석 결과"
            : "🔍 AI 모델 기반 그린워싱 인사이트 분석"}
        </h1>
      </div>

      {/* 분석 필드별 프로젝트 모델 선택 */}
      {!is_analyze && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            🎯 분석 영역별 전문 모델 선택
          </h2>
          <p className="text-gray-600 mb-6">
            각 분석 영역에서 사용할 전문 프로젝트 모델을 선택하세요. 각
            프로젝트는 특정 분야에 특화된 모델을 보유하고 있습니다.
          </p>

          <div className="space-y-8">
            {analysisFields.map((field) => (
              <div
                key={field.id}
                className="border border-gray-200 rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                      {field.icon} {field.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {field.description}
                    </p>
                  </div>
                  {getSelectedProjectForCategory(field.id) && (
                    <div className="flex flex-col items-end space-y-1">
                      <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full">
                        선택됨: {getSelectedProjectForCategory(field.id)?.name}
                      </span>
                      {getSelectedModelForProject(
                        getSelectedProjectForCategory(field.id)?.id,
                      ) && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                          모델 선택됨
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getProjectsForCategory(field.id).map((project) => (
                    <div
                      key={project.id}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedCategoryProjects[field.id] === project.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() =>
                        handleCategoryProjectSelect(field.id, project.id)
                      }
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-800">
                            {project.name}
                          </h4>
                          <div className="text-sm text-gray-600 mt-1">
                            {project.region_focus} 특화
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {selectedCategoryProjects[field.id] ===
                            project.id && (
                            <span className="text-blue-500 text-lg">✓</span>
                          )}
                          <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                            {project.models.length}개 모델
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3">
                        {project.description}
                      </p>

                      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-gray-500">모델 수:</span>
                            <span className="font-medium">
                              {project.models.length}개
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">최고 정확도:</span>
                            <span className="font-medium text-green-600">
                              {(
                                Math.max(
                                  ...project.models.map((m) => m.accuracy),
                                ) * 100
                              ).toFixed(1)}
                              %
                            </span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-gray-500">특성 수:</span>
                            <span className="font-medium">
                              {Math.max(
                                ...project.models.map((m) => m.features_count),
                              )}
                              개
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">데이터:</span>
                            <span className="font-medium">
                              {project.dataset_size.split(" ")[0]}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-gray-200">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">
                            최신 학습:{" "}
                            {formatDate(
                              Math.max(
                                ...project.models.map(
                                  (m) => new Date(m.trained_date),
                                ),
                              ),
                            )}
                          </span>
                          <div className="flex items-center space-x-1">
                            <div className="w-12 bg-gray-200 rounded-full h-1">
                              <div
                                className="bg-green-600 h-1 rounded-full"
                                style={{
                                  width: `${Math.max(...project.models.map((m) => m.specialization_score)) * 100}%`,
                                }}
                              ></div>
                            </div>
                            <span className="text-green-600 font-medium">
                              {(
                                Math.max(
                                  ...project.models.map(
                                    (m) => m.specialization_score,
                                  ),
                                ) * 100
                              ).toFixed(0)}
                              %
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 선택된 프로젝트의 모델 선택 UI */}
                {selectedCategoryProjects[field.id] && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      🤖 사용할 모델 선택 (
                      {getSelectedProjectForCategory(field.id)?.name})
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {getSelectedProjectForCategory(field.id)?.models.map(
                        (model) => (
                          <div
                            key={model.id}
                            className={`border rounded-lg p-3 cursor-pointer transition-all ${
                              isModelSelected(
                                selectedCategoryProjects[field.id],
                                model.id,
                              )
                                ? "border-green-500 bg-green-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                            onClick={() =>
                              handleModelSelect(
                                selectedCategoryProjects[field.id],
                                model.id,
                              )
                            }
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h5 className="font-medium text-gray-800 text-sm">
                                  {model.name}
                                </h5>
                                <p className="text-xs text-gray-600">
                                  {model.type}
                                </p>
                              </div>
                              {isModelSelected(
                                selectedCategoryProjects[field.id],
                                model.id,
                              ) && (
                                <span className="text-green-500 text-sm">
                                  ✓
                                </span>
                              )}
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-500">정확도:</span>
                                <span className="font-medium text-green-600">
                                  {(model.accuracy * 100).toFixed(1)}%
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-500">특성:</span>
                                <span className="font-medium">
                                  {model.features_count}개
                                </span>
                              </div>
                            </div>

                            <div className="mt-2 pt-2 border-t border-gray-200">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-500">
                                  학습: {formatDate(model.trained_date)}
                                </span>
                                <div className="flex items-center space-x-1">
                                  <div className="w-8 bg-gray-200 rounded-full h-1">
                                    <div
                                      className="bg-blue-600 h-1 rounded-full"
                                      style={{
                                        width: `${model.specialization_score * 100}%`,
                                      }}
                                    ></div>
                                  </div>
                                  <span className="text-blue-600 font-medium">
                                    {(model.specialization_score * 100).toFixed(
                                      0,
                                    )}
                                    %
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ),
                      )}
                    </div>

                    {!getSelectedModelForProject(
                      selectedCategoryProjects[field.id],
                    ) && (
                      <p className="text-sm text-orange-600 mt-2">
                        ⚠️ 이 분석 영역에서 사용할 모델을 1개 선택해주세요
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 선택된 모델 조합 요약 */}
          {Object.keys(selectedCategoryProjects).length > 0 && (
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-4">
                선택된 분석 모델 조합 (
                {Object.keys(selectedCategoryProjects).length}개 영역,{" "}
                {getTotalSelectedModels()}개 모델)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(selectedCategoryProjects).map(
                  ([categoryId, projectId]) => {
                    const field = analysisFields.find(
                      (f) => f.id === categoryId,
                    );
                    const selectedProject =
                      getSelectedProjectForCategory(categoryId);
                    const selectedModelId =
                      getSelectedModelForProject(projectId);
                    const selectedModel = selectedProject?.models.find(
                      (m) => m.id === selectedModelId,
                    );

                    return (
                      <div
                        key={categoryId}
                        className="p-3 bg-white rounded border"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span>{field?.icon}</span>
                            <span className="font-medium">{field?.name}</span>
                          </div>
                          <button
                            onClick={() =>
                              handleCategoryProjectSelect(categoryId, null)
                            }
                            className="text-red-500 hover:text-red-700 text-sm p-1"
                          >
                            ✕
                          </button>
                        </div>

                        <div className="text-sm text-gray-600 mb-1">
                          📁 {selectedProject?.name}
                        </div>

                        {selectedModel ? (
                          <div className="text-xs text-gray-500">
                            <div className="flex justify-between items-center p-1 bg-gray-50 rounded">
                              <span>🤖 {selectedModel.name}</span>
                              <span className="text-green-600">
                                {(selectedModel.accuracy * 100).toFixed(1)}%
                              </span>
                            </div>
                            <div className="mt-1 text-gray-400">
                              {selectedModel.type}
                            </div>
                          </div>
                        ) : (
                          <div className="text-xs text-orange-600">
                            ⚠️ 모델을 선택해주세요
                          </div>
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          )}

          {/* 분석 실행 버튼 */}
          <div className="mt-8 text-center">
            <button
              className={`px-8 py-3 rounded-lg font-semibold text-white transition-colors ${
                Object.keys(selectedCategoryProjects).length > 0 &&
                !isAnalyzing &&
                isAnalysisReady()
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
              disabled={
                Object.keys(selectedCategoryProjects).length === 0 ||
                isAnalyzing ||
                !isAnalysisReady()
              }
              onClick={() => runAnalysis()}
            >
              {isAnalyzing ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>AI 모델 예측 및 LLM 보고서 생성 중...</span>
                </div>
              ) : (
                `🚀 종합 인사이트 분석 시작 (${Object.keys(selectedCategoryProjects).length}개 영역, ${getTotalSelectedModels()}개 모델)`
              )}
            </button>

            {Object.keys(selectedCategoryProjects).length === 0 && (
              <p className="text-sm text-red-600 mt-2">
                분석할 영역의 프로젝트를 최소 1개 이상 선택해주세요
              </p>
            )}

            {Object.keys(selectedCategoryProjects).length > 0 &&
              !isAnalysisReady() && (
                <p className="text-sm text-orange-600 mt-2">
                  ⚠️ 선택한 모든 프로젝트에서 모델을 1개씩 선택해주세요
                </p>
              )}

            <p className="text-xs text-gray-500 mt-2">
              선택된 각 영역의 전문 모델들이 협업하여 종합적인 그린워싱 분석을
              수행합니다
            </p>
          </div>
        </div>
      )}

      {/* 분석 결과 대시보드 */}
      {analysisResults && (
        <div className="space-y-6">
          {/* 분석 요약 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              📈 분석 결과 요약
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-800">
                  {analysisResults.analysis_summary.total_projects_analyzed.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">총 분석 프로젝트</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {analysisResults.analysis_summary.high_risk_projects}
                </div>
                <div className="text-sm text-gray-500">고위험 프로젝트</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {analysisResults.analysis_summary.medium_risk_projects}
                </div>
                <div className="text-sm text-gray-500">중위험 프로젝트</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {(
                    analysisResults.analysis_summary.analysis_confidence * 100
                  ).toFixed(1)}
                  %
                </div>
                <div className="text-sm text-gray-500">분석 신뢰도</div>
              </div>
            </div>
          </div>

          {/* LLM 기반 필드별 보고서 */}
          {analysisResults.field_reports &&
            analysisResults.field_reports.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  🤖 AI 분석 보고서
                </h2>
                <p className="text-gray-600 mb-6">
                  각 분석 영역별로 선택된 모델의 예측 결과를 바탕으로 LLM이
                  생성한 상세 보고서입니다.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {analysisResults.field_reports.map((report) => (
                    <div
                      key={report.field_id}
                      className="border border-gray-200 rounded-lg p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                            {
                              analysisFields.find(
                                (f) => f.id === report.field_id,
                              )?.icon
                            }{" "}
                            {report.field_name}
                          </h3>
                          <div className="text-sm text-gray-600 mt-1">
                            📊 {report.model_name} •{" "}
                            {(report.model_accuracy * 100).toFixed(1)}% 정확도
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-blue-600">
                            신뢰도 {(report.confidence_score * 100).toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(report.generated_at).toLocaleString(
                              "ko-KR",
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                          {report.report_content}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="text-center p-2 bg-blue-50 rounded">
                          <div className="font-semibold text-blue-700">
                            {report.predictions_summary.total_analyzed?.toLocaleString() ||
                              "N/A"}
                          </div>
                          <div className="text-gray-600">분석 데이터</div>
                        </div>
                        <div className="text-center p-2 bg-green-50 rounded">
                          <div className="font-semibold text-green-700">
                            {report.model_type}
                          </div>
                          <div className="text-gray-600">모델 유형</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* 핵심 인사이트 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              💡 핵심 인사이트
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysisResults.key_insights.map((insight) => (
                <div
                  key={insight.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedInsight?.id === insight.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedInsight(insight)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800">
                      {insight.title}
                    </h3>
                    <div className="flex items-center space-x-1">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${insight.importance * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {(insight.importance * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">
                    {insight.description}
                  </p>

                  {insight.affected_projects > 0 && (
                    <div className="text-xs text-gray-500 mb-2">
                      영향받는 프로젝트:{" "}
                      {insight.affected_projects.toLocaleString()}개
                    </div>
                  )}

                  <div className="text-xs text-blue-600 font-medium">
                    💼 권장사항: {insight.recommendation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 시각화 차트들 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 위험도 분포 파이 차트 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                🎯 위험도 분포
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analysisResults.risk_distribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {analysisResults.risk_distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 국가별 위험도 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                🌍 국가별 위험도 TOP 5
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analysisResults.country_risk_data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="country" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="risk_score" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 연도별 트렌드 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                📈 연도별 그린워싱 비율 트렌드
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analysisResults.temporal_trend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="greenwashing_rate"
                      stroke="#ef4444"
                      name="그린워싱 비율 (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 특성 중요도 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                🔍 특성 중요도
              </h3>
              <div className="space-y-3">
                {analysisResults.feature_importance.map((feature, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">
                        {feature.description}
                      </span>
                      <span className="text-gray-600">
                        {(feature.importance * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${feature.importance * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 액션 아이템 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              📋 권장 조치사항
            </h2>
            <div className="space-y-3">
              {analysisResults.key_insights.map((insight, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">
                      {insight.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {insight.recommendation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI 채팅 인터페이스 - is_analyze가 true일 때만 표시 */}
          {is_analyze && (
            <div className="mt-6">
              <AnalyticsChatInterface analysisResults={analysisResults} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

AnalyticsDetailPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default AnalyticsDetailPage;
