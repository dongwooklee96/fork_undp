import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import {
  BarChart3,
  FileText,
  TrendingUp,
  Globe,
  Shield,
  Database,
} from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface PageProps {
  features?: Feature[];
  hero_title?: string;
  hero_highlight?: string;
  subtitle?: string;
  subtitle_highlight?: string;
  cta_primary?: string;
  cta_secondary?: string;
}

const HomePage = (props: PageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const features: Feature[] = [
    {
      icon: <Shield className="w-8 h-8 text-undp-blue" />,
      title: "그린워싱 탐지",
      description:
        "AI 기반 분석으로 기업의 지속가능성 보고서에서 그린워싱 요소를 탐지하고 신뢰도를 평가합니다",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-undp-blue" />,
      title: "ODA 투자 효율성",
      description:
        "공적개발원조 자금의 집행률, 체납률 등을 분석하여 투자 효율성을 최적화합니다",
    },
    {
      icon: <FileText className="w-8 h-8 text-undp-blue" />,
      title: "AI 보고서 생성",
      description:
        "분석 결과를 바탕으로 정책 제언과 액션 아이템이 포함된 PDF 보고서를 자동 생성합니다",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/images/bg_earth.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div
            className={`text-center transition-all duration-700 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Main heading */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              데이터로 만드는{" "}
              <span className="text-undp-sky">지속가능한 미래</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              UNDP DataBridge는 AI 기반 데이터 분석을 통해
              <span className="block mt-2 font-medium text-white">
                지속가능발전목표 달성을 위한 인사이트를 제공합니다
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard"
                className="bg-undp-blue text-white px-6 py-3 rounded-lg hover:bg-undp-dark-blue transition-colors duration-200 font-medium inline-flex items-center justify-center"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                대시보드 시작하기
              </Link>
              <Link
                href="/demo"
                className="bg-white text-undp-blue border-2 border-undp-blue px-6 py-3 rounded-lg hover:bg-undp-gray transition-colors duration-200 font-medium inline-flex items-center justify-center"
              >
                데모 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
                 linear-gradient(to right, #0468B1 1px, transparent 1px),
                 linear-gradient(to bottom, #0468B1 1px, transparent 1px)
               `,
            backgroundSize: "60px 60px",
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-undp-text mb-4">
              주요 기능
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              데이터 기반 의사결정을 위한 강력한 분석 도구
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center group p-8 border-2 border-gray-100 rounded-xl hover:border-undp-blue/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-undp-blue rounded-full mb-6 group-hover:bg-undp-sky transition-colors duration-300">
                  {React.cloneElement(feature.icon as React.ReactElement, {
                    className: "w-8 h-8 text-white",
                  })}
                </div>
                <h3 className="text-xl font-semibold text-undp-text mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-undp-blue via-undp-sky to-undp-blue relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white rounded-full"></div>
          <div className="absolute bottom-32 right-1/3 w-24 h-24 border border-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              신뢰할 수 있는 성과
            </h2>
            <p className="text-xl text-white/90">
              검증된 데이터와 분석 결과로 여러분의 의사결정을 지원합니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <div className="text-5xl font-bold text-white mb-3 group-hover:scale-105 transition-transform duration-300">
                17
              </div>
              <p className="text-white/90 text-lg font-medium">
                SDGs 목표 커버리지
              </p>
              <p className="text-white/70 text-sm mt-2">
                모든 지속가능발전목표 분석
              </p>
            </div>

            <div className="group text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Database className="w-10 h-10 text-white" />
              </div>
              <div className="text-5xl font-bold text-white mb-3 group-hover:scale-105 transition-transform duration-300">
                50+
              </div>
              <p className="text-white/90 text-lg font-medium">
                데이터 소스 연동
              </p>
              <p className="text-white/70 text-sm mt-2">
                다양한 글로벌 데이터베이스
              </p>
            </div>

            <div className="group text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <div className="text-5xl font-bold text-white mb-3 group-hover:scale-105 transition-transform duration-300">
                95%
              </div>
              <p className="text-white/90 text-lg font-medium">분석 정확도</p>
              <p className="text-white/70 text-sm mt-2">AI 기반 정밀 분석</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
