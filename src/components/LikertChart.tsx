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

  useEffect(() => {
    const svg = d3.select(ref.current!);
    svg.selectAll("*").remove();

    const width = 600;
    const height = 260;
    const margin = { top: 20, right: 20, bottom: 60, left: 60 };

    const counts: CountRow[] = L.map((label) => ({
      label,
      value: answers.filter((a) =>
        a.toLowerCase().includes(label.toLowerCase())
      ).length,
    }));

    const x = d3
      .scaleBand()
      .domain(L)
      .range([margin.left, width - margin.right])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(counts, (d: CountRow) => d.value) || 1])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const color = d3.scaleOrdinal<string, string>()
      .domain(L)
      .range([
        "#10b981",
        "#facc15",
        "#f97316",
        "#ef4444",
        "#7f1d1d",
      ]);

    svg
      .selectAll("rect")
      .data(counts)
      .enter()
      .append("rect")
      .attr("x", (d: CountRow) => x(d.label)!)
      .attr("width", x.bandwidth())
      .attr("y", height - margin.bottom)
      .attr("height", 0)
      .attr("fill", (d: CountRow) => color(d.label)!)
      .transition()
      .duration(700)
      .attr("y", (d: CountRow) => y(d.value))
      .attr("height", (d: CountRow) => height - margin.bottom - y(d.value));

    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-25)")
      .style("text-anchor", "end");

    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y));
  }, [answers]);

  return <svg ref={ref} width={600} height={260}></svg>;
}
