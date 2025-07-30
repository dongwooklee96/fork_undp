import React, { useState, useEffect, useRef } from "react";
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
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import * as d3 from "d3";

const DashBoardPage = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const rankingSvgRef = useRef<SVGSVGElement>(null);

  // yearly_trends.csv 데이터
  const yearlyTrendData = [
    { 
      year: "2020", 
      total_projects: 16118,
      total_investment: 25229,
      high_risk_projects: 0,
      medium_risk_projects: 1283,
      low_risk_projects: 14835,
      greenwashing_rate: 8.0,
      average_investment: 1,
      text_inconsistency_count: 148,
      investment_inconsistency_count: 2968,
      excessive_markers_count: 1283
    },
    { 
      year: "2021", 
      total_projects: 21600,
      total_investment: 39767,
      high_risk_projects: 0,
      medium_risk_projects: 1711,
      low_risk_projects: 19889,
      greenwashing_rate: 7.9,
      average_investment: 1,
      text_inconsistency_count: 195,
      investment_inconsistency_count: 3969,
      excessive_markers_count: 1711
    },
    { 
      year: "2022", 
      total_projects: 26720,
      total_investment: 44076,
      high_risk_projects: 0,
      medium_risk_projects: 2164,
      low_risk_projects: 24556,
      greenwashing_rate: 8.1,
      average_investment: 1,
      text_inconsistency_count: 249,
      investment_inconsistency_count: 4869,
      excessive_markers_count: 2164
    },
    { 
      year: "2023", 
      total_projects: 26955,
      total_investment: 46619,
      high_risk_projects: 0,
      medium_risk_projects: 2312,
      low_risk_projects: 24643,
      greenwashing_rate: 8.6,
      average_investment: 1,
      text_inconsistency_count: 237,
      investment_inconsistency_count: 5127,
      excessive_markers_count: 2312
    },
    { 
      year: "2024", 
      total_projects: 16011,
      total_investment: 26327,
      high_risk_projects: 0,
      medium_risk_projects: 1258,
      low_risk_projects: 14753,
      greenwashing_rate: 7.9,
      average_investment: 1,
      text_inconsistency_count: 133,
      investment_inconsistency_count: 2859,
      excessive_markers_count: 1258
    }
  ];

  // 최신 데이터 (2024년)
  const latestData = yearlyTrendData[yearlyTrendData.length - 1];

  // 분석 보고서 데이터
  const overallStats = {
    totalProjects: 107404,
    totalInvestment: 182020,
    avgInvestment: 1,
    riskDistribution: {
      high: { count: 0, percentage: 0 },
      medium: { count: 8728, percentage: 8.1 },
      low: { count: 98676, percentage: 91.9 },
    },
  };

  const countryRiskData = [
    { country: "UAE", risk: 5.2, riskProjects: 0, totalProjects: 472, iso: "ARE" },
    { country: "Germany", risk: 4.9, riskProjects: 0, totalProjects: 535, iso: "DEU" },
    { country: "UK", risk: 4.8, riskProjects: 0, totalProjects: 960, iso: "GBR" },
    { country: "Canada", risk: 4.6, riskProjects: 0, totalProjects: 800, iso: "CAN" },
    { country: "France", risk: 4.4, riskProjects: 0, totalProjects: 206, iso: "FRA" },
    { country: "Norway", risk: 4.4, riskProjects: 0, totalProjects: 714, iso: "NOR" },
    { country: "Netherlands", risk: 4.1, riskProjects: 0, totalProjects: 171, iso: "NLD" },
    { country: "China", risk: 4.1, riskProjects: 0, totalProjects: 971, iso: "CHN" },
    { country: "Switzerland", risk: 4.0, riskProjects: 0, totalProjects: 314, iso: "CHE" },
    { country: "Russia", risk: 3.9, riskProjects: 0, totalProjects: 763, iso: "RUS" },
  ];

  // 위험도에 따른 색상 함수
  const getRiskColor = (risk: number) => {
    if (risk === 5.2) return "#8b0000"; // UAE - 진한 빨강
    if (risk === 4.9) return "#ff4500"; // Germany - 주황빨강
    if (risk === 4.8) return "#ff6347"; // UK - 토마토색
    if (risk === 4.6) return "#ff8c00"; // Canada - 진한 주황
    if (risk === 4.4) return "#ffa500"; // France & Norway - 주황
    if (risk === 4.1) return "#32cd32"; // Netherlands & China - 라임그린
    if (risk === 4.0) return "#00ced1"; // Switzerland - 진한 터키색
    if (risk === 3.9) return "#4169e1"; // Russia - 로얄블루
    return "#9ca3af"; // 데이터 없음 - 회색
  };

  const patternAnalysisData = [
    { pattern: "텍스트 불일치", count: 962, percentage: 0.9, severity: "보통" },
    { pattern: "투자 불일치", count: 19792, percentage: 18.4, severity: "높음" },
    { pattern: "마커 과다 사용", count: 8728, percentage: 8.1, severity: "높음" },
  ];

  // D3.js 세계지도 그리기
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 800;
    const height = 400;

    const projection = d3.geoMercator()
      .scale(130)
      .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    const getCountryData = (geoProperties: any) => {
      const name = geoProperties.NAME || geoProperties.NAME_EN || geoProperties.ADMIN || 
                  geoProperties.name || geoProperties.country || geoProperties.NAME_LONG ||
                  geoProperties.SOVEREIGNT || geoProperties.NAME_SORT || '';
      
      const countryMapping: { [key: string]: string } = {
        'Germany': 'Germany', 'DEU': 'Germany', 'Deutschland': 'Germany',
        'United Kingdom': 'UK', 'GBR': 'UK', 'Great Britain': 'UK', 'England': 'UK',
        'Russian Federation': 'Russia', 'Russia': 'Russia', 'RUS': 'Russia',
        'China': 'China', 'CHN': 'China', "People's Republic of China": 'China',
        'Canada': 'Canada', 'CAN': 'Canada',
        'France': 'France', 'FRA': 'France',
        'Norway': 'Norway', 'NOR': 'Norway',
        'Netherlands': 'Netherlands', 'NLD': 'Netherlands', 'Holland': 'Netherlands',
        'Switzerland': 'Switzerland', 'CHE': 'Switzerland',
        'United Arab Emirates': 'UAE', 'ARE': 'UAE', 'UAE': 'UAE'
      };

      const mappedName = countryMapping[name];
      if (mappedName) {
        return countryRiskData.find(c => c.country === mappedName);
      }
      return countryRiskData.find(c => c.country === name);
    };

    d3.json("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson")
      .then((data: any) => {
        svg.selectAll("path")
          .data(data.features)
          .enter()
          .append("path")
          .attr("d", path)
          .attr("fill", (d: any) => {
            const countryData = getCountryData(d.properties);
            return countryData ? getRiskColor(countryData.risk) : "#e5e7eb";
          })
          .attr("stroke", "#d1d5db")
          .attr("stroke-width", 0.5)
          .style("cursor", (d: any) => {
            const countryData = getCountryData(d.properties);
            return countryData ? "pointer" : "default";
          })
          .on("mouseover", function(event, d: any) {
            const countryData = getCountryData(d.properties);
            const geoName = d.properties.NAME || d.properties.NAME_EN || d.properties.ADMIN || 'Unknown';
            
            if (countryData) {
              d3.select(this)
                .attr("fill", getRiskColor(countryData.risk - 0.3))
                .attr("stroke", "#333")
                .attr("stroke-width", 2);
                
              const [mouseX, mouseY] = d3.pointer(event, svg.node());
              
              const tooltip = svg.append("g")
                .attr("id", "tooltip")
                .attr("transform", `translate(${Math.min(mouseX + 10, width - 160)}, ${Math.max(mouseY - 70, 10)})`);
                
              tooltip.append("rect")
                .attr("width", 150)
                .attr("height", 80)
                .attr("fill", "white")
                .attr("stroke", getRiskColor(countryData.risk))
                .attr("stroke-width", 2)
                .attr("rx", 8)
                .style("filter", "drop-shadow(0 4px 8px rgba(0,0,0,0.1))");
                
              tooltip.append("text")
                .attr("x", 10).attr("y", 20)
                .text(countryData.country)
                .style("font-weight", "bold").style("font-size", "14px");
                
              tooltip.append("text")
                .attr("x", 10).attr("y", 38)
                .text(`지도명: ${geoName}`)
                .style("font-size", "10px").style("fill", "#999");
                
              tooltip.append("text")
                .attr("x", 10).attr("y", 53)
                .text(`위험도: ${countryData.risk}`)
                .style("font-size", "12px").style("fill", getRiskColor(countryData.risk));
                
              tooltip.append("text")
                .attr("x", 10).attr("y", 70)
                .text(`프로젝트: ${countryData.totalProjects}개`)
                .style("font-size", "12px").style("fill", "#666");
            }
          })
          .on("mouseout", function(event, d: any) {
            const countryData = getCountryData(d.properties);
            d3.select(this)
              .attr("fill", countryData ? getRiskColor(countryData.risk) : "#e5e7eb")
              .attr("stroke", "#d1d5db")
              .attr("stroke-width", 0.5);
            svg.select("#tooltip").remove();
          })
          .on("click", function(event, d: any) {
            const countryData = getCountryData(d.properties);
            if (countryData) {
              setSelectedCountry(selectedCountry === countryData.country ? null : countryData.country);
            }
          });
      })
      .catch(error => {
        console.error("지도 데이터 로드 실패:", error);
        svg.append("text")
          .attr("x", width / 2).attr("y", height / 2)
          .attr("text-anchor", "middle")
          .style("font-size", "16px").style("fill", "#666")
          .text("지도를 로드할 수 없습니다. 아래 차트를 참고하세요.");
      });
  }, [countryRiskData, selectedCountry]);

  // D3.js TOP 순위 차트 그리기
  useEffect(() => {
    if (!rankingSvgRef.current) return;

    const svg = d3.select(rankingSvgRef.current);
    svg.selectAll("*").remove();

    const width = 800;
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 40, left: 150 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    // 차트 그룹 생성
    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // 스케일 설정
    const xScale = d3.scaleLinear()
      .domain([0, d3.max(countryRiskData, d => d.risk) * 1.1])
      .range([0, chartWidth]);

    const yScale = d3.scaleBand()
      .domain(countryRiskData.map(d => d.country))
      .range([0, chartHeight])
      .padding(0.1);

    // 배경 그리드 라인
    g.selectAll(".grid-line")
      .data(xScale.ticks(6))
      .enter()
      .append("line")
      .attr("class", "grid-line")
      .attr("x1", d => xScale(d))
      .attr("x2", d => xScale(d))
      .attr("y1", 0)
      .attr("y2", chartHeight)
      .attr("stroke", "#e5e7eb")
      .attr("stroke-width", 1)
      .attr("opacity", 0.5);

    // 바 차트 생성
    const bars = g.selectAll(".bar")
      .data(countryRiskData)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", 0)
      .attr("y", d => yScale(d.country))
      .attr("width", 0)
      .attr("height", yScale.bandwidth())
      .attr("fill", d => getRiskColor(d.risk))
      .attr("rx", 4)
      .style("cursor", "pointer")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .attr("opacity", 0.8)
          .attr("stroke", "#333")
          .attr("stroke-width", 2);

        // 툴팁 생성
        const tooltip = svg.append("g")
          .attr("id", "ranking-tooltip")
          .attr("transform", `translate(${margin.left + xScale(d.risk) + 10}, ${margin.top + yScale(d.country) + yScale.bandwidth()/2})`);

        const rect = tooltip.append("rect")
          .attr("width", 120)
          .attr("height", 60)
          .attr("fill", "white")
          .attr("stroke", getRiskColor(d.risk))
          .attr("stroke-width", 2)
          .attr("rx", 6)
          .style("filter", "drop-shadow(0 4px 8px rgba(0,0,0,0.1))");

        tooltip.append("text")
          .attr("x", 10)
          .attr("y", 18)
          .text(d.country)
          .style("font-weight", "bold")
          .style("font-size", "12px");

        tooltip.append("text")
          .attr("x", 10)
          .attr("y", 35)
          .text(`위험도: ${d.risk}`)
          .style("font-size", "11px")
          .style("fill", getRiskColor(d.risk));

        tooltip.append("text")
          .attr("x", 10)
          .attr("y", 50)
          .text(`${d.totalProjects}개 프로젝트`)
          .style("font-size", "10px")
          .style("fill", "#666");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .attr("opacity", 1)
          .attr("stroke", "none");
        
        svg.select("#ranking-tooltip").remove();
      })
      .on("click", function(event, d) {
        setSelectedCountry(selectedCountry === d.country ? null : d.country);
      });

    // 바 애니메이션
    bars.transition()
      .duration(1000)
      .delay((d, i) => i * 100)
      .attr("width", d => xScale(d.risk));

    // 순위 라벨 추가
    g.selectAll(".rank-label")
      .data(countryRiskData)
      .enter()
      .append("text")
      .attr("class", "rank-label")
      .attr("x", -10)
      .attr("y", d => yScale(d.country) + yScale.bandwidth()/2)
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .style("font-size", "12px")
      .style("font-weight", "bold")
      .style("fill", "#374151")
      .text((d, i) => `#${i + 1}`);

    // 국가명 라벨 추가
    g.selectAll(".country-label")
      .data(countryRiskData)
      .enter()
      .append("text")
      .attr("class", "country-label")
      .attr("x", -20)
      .attr("y", d => yScale(d.country) + yScale.bandwidth()/2)
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .style("font-size", "11px")
      .style("fill", "#6b7280")
      .text(d => d.country);

    // 위험도 값 라벨 추가
    g.selectAll(".value-label")
      .data(countryRiskData)
      .enter()
      .append("text")
      .attr("class", "value-label")
      .attr("x", d => xScale(d.risk) + 8)
      .attr("y", d => yScale(d.country) + yScale.bandwidth()/2)
      .attr("dy", "0.35em")
      .style("font-size", "12px")
      .style("font-weight", "bold")
      .style("fill", d => getRiskColor(d.risk))
      .text(d => d.risk)
      .style("opacity", 0)
      .transition()
      .duration(1000)
      .delay((d, i) => i * 100 + 500)
      .style("opacity", 1);

    // X축 추가
    const xAxis = d3.axisBottom(xScale)
      .ticks(6)
      .tickFormat(d => d.toString());

    g.append("g")
      .attr("transform", `translate(0, ${chartHeight})`)
      .call(xAxis)
      .selectAll("text")
      .style("font-size", "11px")
      .style("fill", "#6b7280");

    // X축 라벨
    g.append("text")
      .attr("x", chartWidth / 2)
      .attr("y", chartHeight + 35)
      .attr("text-anchor", "middle")
      .style("font-size", "12px")
      .style("fill", "#374151")
      .text("위험도 점수");

  }, [countryRiskData, selectedCountry, getRiskColor]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">🤖 UNDP 그린워싱 탐지 대시보드</h1>
        <div className="text-sm text-gray-500">
          마지막 업데이트: 2025-07-28 23:00
        </div>
      </div>

      {/* 그린워싱 위험도 세계지도 */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">🌍 그린워싱 위험도 세계지도</h2>
        
        <div className="w-full h-96 bg-white border border-gray-200 rounded-lg relative overflow-hidden">
          <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 800 400" style={{ background: '#f8fafc' }}>
          </svg>
        </div>

        {selectedCountry && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            {(() => {
              const country = countryRiskData.find((c) => c.country === selectedCountry);
              const rank = countryRiskData.findIndex((c) => c.country === selectedCountry) + 1;
              return country ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-gray-600">국가</div>
                    <div className="font-bold text-gray-800">{country.country}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">위험도 순위</div>
                    <div className="font-bold text-red-600">#{rank}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">위험도</div>
                    <div className="font-bold" style={{ color: getRiskColor(country.risk) }}>
                      {country.risk}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">프로젝트 수</div>
                    <div className="font-bold text-gray-800">{country.totalProjects}개</div>
                  </div>
                </div>
              ) : null;
            })()}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#8b0000" }}></div>
            <span>UAE (5.2)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#ff4500" }}></div>
            <span>Germany (4.9)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#ff6347" }}></div>
            <span>UK (4.8)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#ff8c00" }}></div>
            <span>Canada (4.6)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#ffa500" }}></div>
            <span>France/Norway (4.4)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#32cd32" }}></div>
            <span>Netherlands/China (4.1)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#00ced1" }}></div>
            <span>Switzerland (4.0)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#4169e1" }}></div>
            <span>Russia (3.9)</span>
          </div>
        </div>
      </div>

      {/* 주요 지표 카드 - yearly_trends.csv 데이터 기반 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">총 프로젝트 (2024)</h3>
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">{latestData.total_projects.toLocaleString()}</p>
          <p className="text-sm text-red-600 mt-2">↓ 40.6% 감소 (전년 대비)</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">총 투자액</h3>
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">${latestData.total_investment.toLocaleString()}</p>
          <p className="text-sm text-red-600 mt-2">↓ 43.5% 감소</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">그린워싱 비율</h3>
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">{latestData.greenwashing_rate}%</p>
          <p className="text-sm text-green-600 mt-2">↓ 0.7%p 개선</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">위험 프로젝트</h3>
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-gray-800">{latestData.medium_risk_projects.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-2">주의 단계</p>
        </div>
      </div>

      {/* 연도별 트렌드 차트 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📈 연도별 프로젝트 수 & 그린워싱 비율</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yearlyTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip
                  formatter={(value, name) => {
                    if (name === "total_projects") return [value.toLocaleString() + "개", "총 프로젝트"];
                    if (name === "greenwashing_rate") return [value + "%", "그린워싱 비율"];
                    return [value, name];
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="total_projects" fill="#3b82f6" name="총 프로젝트" />
                <Line yAxisId="right" type="monotone" dataKey="greenwashing_rate" stroke="#ef4444" strokeWidth={3} name="그린워싱 비율 (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">💰 연도별 투자액 트렌드</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yearlyTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => {
                    if (name === "total_investment") return ["$" + value.toLocaleString(), "총 투자액"];
                    return [value, name];
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="total_investment" stroke="#10b981" strokeWidth={3} fill="#10b981" name="총 투자액 ($)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🎯 연도별 위험도 분포</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yearlyTrendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => {
                    if (name === "low_risk_projects") return [value.toLocaleString() + "개", "정상 프로젝트"];
                    if (name === "medium_risk_projects") return [value.toLocaleString() + "개", "주의 프로젝트"];
                    return [value, name];
                  }}
                />
                <Legend />
                <Bar dataKey="low_risk_projects" stackId="risk" fill="#10b981" name="정상 프로젝트" />
                <Bar dataKey="medium_risk_projects" stackId="risk" fill="#f59e0b" name="주의 프로젝트" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🔍 그린워싱 패턴별 트렌드</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yearlyTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => {
                    if (name === "text_inconsistency_count") return [value.toLocaleString() + "건", "텍스트 불일치"];
                    if (name === "investment_inconsistency_count") return [value.toLocaleString() + "건", "투자 불일치"];
                    if (name === "excessive_markers_count") return [value.toLocaleString() + "건", "마커 과다사용"];
                    return [value, name];
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="text_inconsistency_count" stroke="#8b5cf6" strokeWidth={2} name="텍스트 불일치" />
                <Line type="monotone" dataKey="investment_inconsistency_count" stroke="#ef4444" strokeWidth={2} name="투자 불일치" />
                <Line type="monotone" dataKey="excessive_markers_count" stroke="#f59e0b" strokeWidth={2} name="마커 과다사용" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">🌍 국가별 위험도 히트맵</h2>
          <div className="h-96 overflow-y-auto border border-gray-200 rounded p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {countryRiskData.map((country, index) => (
                <div
                  key={country.iso}
                  className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${selectedCountry === country.country ? "border-blue-500 shadow-lg" : "border-gray-200 hover:border-gray-300"}`}
                  style={{
                    backgroundColor: getRiskColor(country.risk) + "20",
                    borderLeftColor: getRiskColor(country.risk),
                    borderLeftWidth: "4px",
                  }}
                  onClick={() => {
                    setSelectedCountry(selectedCountry === country.country ? null : country.country);
                  }}
                >
                  <div className="text-xs font-bold text-gray-600">#{index + 1}</div>
                  <div className="font-semibold text-gray-800 text-sm mb-1">{country.country}</div>
                  <div className="text-xs text-gray-600 mb-2">{country.totalProjects}개 프로젝트</div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold" style={{ color: getRiskColor(country.risk) }}>{country.risk}</span>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getRiskColor(country.risk) }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">📊 국가별 위험도 TOP 10</h2>
          <div className="space-y-3">
            {countryRiskData.map((country, index) => (
              <div key={country.iso} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-sm font-bold text-gray-600 w-6">{index + 1}</div>
                  <div>
                    <div className="font-medium text-gray-800">{country.country}</div>
                    <div className="text-xs text-gray-500">{country.totalProjects}개 프로젝트</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: getRiskColor(country.risk) }}></div>
                  <span className="font-bold text-gray-700">{country.risk}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* D3.js TOP 순위 차트 */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">📊 국가별 위험도 TOP 10 순위</h2>
        
        <div className="w-full h-96 bg-white border border-gray-200 rounded-lg relative overflow-hidden">
          <svg
            ref={rankingSvgRef}
            width="100%"
            height="100%"
            viewBox="0 0 800 400"
            style={{ background: '#fefefe' }}
          >
          </svg>
        </div>
        
        <div className="mt-4 text-sm text-gray-600">
          <p>💡 막대를 클릭하면 세계지도에서 해당 국가가 선택됩니다.</p>
        </div>
      </div>

      {/* 주요 발견사항 및 권장 조치사항 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">💡 주요 발견사항</h2>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700"><strong>높은 위험도 국가:</strong> UAE가 5.2점으로 최고 위험도</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700"><strong>주요 패턴:</strong> 투자 불일치가 19,792건으로 가장 많음</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700"><strong>투자 규모:</strong> 위험 프로젝트 평균 투자액은 $0</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">📋 권장 조치사항</h2>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="text-red-500 mt-1">🚨</div>
              <p className="text-sm text-gray-700"><strong>즉시 검토:</strong> 위험도 90점 이상 국가의 프로젝트 재평가</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-blue-500 mt-1">🔍</div>
              <p className="text-sm text-gray-700"><strong>정밀 조사:</strong> 텍스트-마커 불일치 프로젝트 검증 강화</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-green-500 mt-1">📊</div>
              <p className="text-sm text-gray-700"><strong>모니터링:</strong> 투자액 대비 기후마커 비율 지속 관찰</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

DashBoardPage.layout = (page) => <SideLayout>{page}</SideLayout>;

export default DashBoardPage;