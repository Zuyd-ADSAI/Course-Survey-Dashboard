import * as d3 from "d3";
import { useEffect, useRef } from "react";

interface Props {
  answers: string[];
}

interface CountRow {
  label: string;
  value: number;
}

export default function LikertChart({ answers }: Props) {
  const ref = useRef<SVGSVGElement | null>(null);

  const L = [
    "Strongly Agree",
    "Agree",
    "Neutral",
    "Disagree",
    "Strongly Disagree",
  ];

  // ✅ Normalize numeric or text answers into clean Likert labels
  const normalizeLikert = (value: string): string | null => {
    if (!value) return null;

    const v = value.trim().toLowerCase();

    // Numeric mapping (most common Excel export)
    if (v === "1") return "Strongly Agree";
    if (v === "2") return "Agree";
    if (v === "3") return "Neutral";
    if (v === "4") return "Disagree";
    if (v === "5") return "Strongly Disagree";

    // Text mapping (case-insensitive safety)
    if (v.includes("strongly agree")) return "Strongly Agree";
    if (v === "agree") return "Agree";
    if (v.includes("neutral")) return "Neutral";
    if (v === "disagree") return "Disagree";
    if (v.includes("strongly disagree")) return "Strongly Disagree";

    return null;
  };

  useEffect(() => {
    const svg = d3.select(ref.current!);
    svg.selectAll("*").remove();

    const width = 600;
    const height = 260;
    const margin = { top: 20, right: 20, bottom: 60, left: 60 };

    // ✅ Normalize answers first
    const normalized = answers
      .map(normalizeLikert)
      .filter(Boolean) as string[];

    // ✅ Build counts safely
    const counts: CountRow[] = L.map((label) => ({
      label,
      value: normalized.filter((a) => a === label).length,
    }));

    const x = d3
      .scaleBand()
      .domain(L)
      .range([margin.left, width - margin.right])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(counts, (d) => d.value) || 1])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const color = d3
      .scaleOrdinal<string, string>()
      .domain(L)
      .range([
        "#10b981", // Strongly Agree
        "#84cc16", // Agree
        "#facc15", // Neutral
        "#f97316", // Disagree
        "#ef4444", // Strongly Disagree
      ]);

    // Bars
    svg
      .selectAll("rect")
      .data(counts)
      .enter()
      .append("rect")
      .attr("x", (d) => x(d.label)!)
      .attr("width", x.bandwidth())
      .attr("y", height - margin.bottom)
      .attr("height", 0)
      .attr("fill", (d) => color(d.label)!)
      .transition()
      .duration(700)
      .attr("y", (d) => y(d.value))
      .attr("height", (d) => height - margin.bottom - y(d.value));

    // X Axis
    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-25)")
      .style("text-anchor", "end");

    // Y Axis
    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y));

  }, [answers]);

  return <svg ref={ref} width={600} height={260}></svg>;
}