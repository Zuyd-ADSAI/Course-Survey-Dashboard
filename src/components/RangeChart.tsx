import * as d3 from "d3";
import { useEffect, useRef } from "react";

interface Props {
  answers: string[];
}

interface CountRow {
  label: string;
  value: number;
}

export default function RangeChart({ answers }: Props) {
  const ref = useRef<SVGSVGElement | null>(null);

  const buckets = ["1-5", "5-10", "10-15", "15+"];

  useEffect(() => {
    const svg = d3.select(ref.current!);
    svg.selectAll("*").remove();

    const width = 600;
    const height = 250;
    const margin = { top: 20, right: 20, bottom: 50, left: 60 };

    const counts: CountRow[] = buckets.map((label) => ({
      label,
      value: answers.filter((a) => a === label).length,
    }));

    const x = d3
      .scaleBand()
      .domain(buckets)
      .range([margin.left, width - margin.right])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(counts, (d: CountRow) => d.value) || 1])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const color = "#6366f1";

    svg
      .selectAll("rect")
      .data(counts)
      .enter()
      .append("rect")
      .attr("x", (d: CountRow) => x(d.label)!)
      .attr("width", x.bandwidth())
      .attr("y", height - margin.bottom)
      .attr("height", 0)
      .attr("fill", color)
      .transition()
      .duration(700)
      .attr("y", (d: CountRow) => y(d.value))
      .attr("height", (d: CountRow) => height - margin.bottom - y(d.value));

    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y));
  }, [answers]);

  return <svg ref={ref} width={600} height={250}></svg>;
}
