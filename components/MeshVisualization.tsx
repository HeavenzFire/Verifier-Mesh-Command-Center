
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const MeshVisualization: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    svg.selectAll("*").remove();

    const nodes = [
      { id: 'ALICE', x: width / 2, y: height / 2, size: 30, color: '#60a5fa' },
      { id: 'LUMOS', x: width / 2, y: height / 4, size: 20, color: '#34d399' },
      { id: 'ECHO', x: width / 4, y: height * 0.75, size: 20, color: '#818cf8' },
      { id: 'NEXUS', x: width * 0.75, y: height * 0.75, size: 20, color: '#f472b6' }
    ];

    const links = [
      { source: 'ALICE', target: 'LUMOS' },
      { source: 'ALICE', target: 'ECHO' },
      { source: 'ALICE', target: 'NEXUS' },
      { source: 'LUMOS', target: 'ECHO' },
      { source: 'LUMOS', target: 'NEXUS' },
      { source: 'ECHO', target: 'NEXUS' }
    ];

    // Draw links
    svg.selectAll("line")
      .data(links)
      .enter()
      .append("line")
      .attr("x1", d => nodes.find(n => n.id === d.source)!.x)
      .attr("y1", d => nodes.find(n => n.id === d.source)!.y)
      .attr("x2", d => nodes.find(n => n.id === d.target)!.x)
      .attr("y2", d => nodes.find(n => n.id === d.target)!.y)
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4")
      .attr("class", "animate-[dash_20s_linear_infinite]");

    // Draw nodes
    const nodeGroups = svg.selectAll("g")
      .data(nodes)
      .enter()
      .append("g")
      .attr("transform", d => `translate(${d.x},${d.y})`);

    nodeGroups.append("circle")
      .attr("r", d => d.size)
      .attr("fill", d => d.color)
      .attr("fill-opacity", 0.1)
      .attr("stroke", d => d.color)
      .attr("stroke-width", 2);

    nodeGroups.append("text")
      .text(d => d.id)
      .attr("dy", ".35em")
      .attr("text-anchor", "middle")
      .attr("fill", "#f8fafc")
      .attr("font-size", "10px")
      .attr("font-weight", "bold");

  }, []);

  return (
    <div className="w-full h-64 bg-slate-900/30 rounded-xl overflow-hidden relative border border-slate-800">
      <div className="absolute top-2 left-3 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
        <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Live Mesh Topology</span>
      </div>
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
};

export default MeshVisualization;
