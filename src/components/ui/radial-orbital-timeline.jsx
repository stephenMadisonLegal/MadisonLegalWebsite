"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Link, Zap } from "lucide-react";
import { Badge } from "./badge";
import { Button } from "./button";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

export default function RadialOrbitalTimeline({ timelineData }) {
  const [expandedItems, setExpandedItems] = useState({});
  const [viewMode, setViewMode] = useState("orbital");
  const [rotationAngle, setRotationAngle] = useState(270);
  const [autoRotate, setAutoRotate] = useState(true);
  const [pulseEffect, setPulseEffect] = useState({});
  const [centerOffset, setCenterOffset] = useState({ x: 0, y: 0 });
  const [activeNodeId, setActiveNodeId] = useState(null);
  const containerRef = useRef(null);
  const orbitRef = useRef(null);
  const nodeRefs = useRef({});

  const handleContainerClick = (e) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });
      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);
        const relatedItems = getRelatedItems(id);
        const newPulseEffect = {};
        relatedItems.forEach((relId) => {
          newPulseEffect[relId] = true;
        });
        setPulseEffect(newPulseEffect);
        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }
      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer;
    if (autoRotate && viewMode === "orbital") {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.3) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }
    return () => {
      if (rotationTimer) clearInterval(rotationTimer);
    };
  }, [autoRotate, viewMode]);

  const centerViewOnNode = (nodeId) => {
    if (viewMode !== "orbital" || !nodeRefs.current[nodeId]) return;
    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;
    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index, total) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 220;
    const radian = (angle * Math.PI) / 180;
    const x = radius * Math.cos(radian) + centerOffset.x;
    const y = radius * Math.sin(radian) + centerOffset.y;
    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(0.4, Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2)));
    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId) => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const isRelatedToActive = (itemId) => {
    if (!activeNodeId) return false;
    const relatedItems = getRelatedItems(activeNodeId);
    return relatedItems.includes(itemId);
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "completed": return "text-white bg-blue-600 border-blue-400";
      case "in-progress": return "text-blue-900 bg-white border-blue-600";
      case "pending": return "text-white bg-slate-400 border-slate-300";
      default: return "text-white bg-slate-400 border-slate-300";
    }
  };

  return (
    <div
      className="w-full min-h-[800px] py-16 flex flex-col items-center justify-center bg-transparent overflow-hidden relative"
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="absolute top-10 text-center z-10 w-full px-6">
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full border border-blue-200 bg-white text-blue-700 shadow-sm">
          Methodology
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">How Automation Works</h2>
        <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto">
          A proven, structured approach to modernizing your law firm.
        </p>
      </div>
      
      <div className="relative w-full max-w-5xl h-[700px] mt-24 flex items-center justify-center">
        <div
          className="absolute w-full h-full flex items-center justify-center"
          ref={orbitRef}
          style={{
            perspective: "1000px",
            transform: `translate(${centerOffset.x}px, ${centerOffset.y}px)`,
          }}
        >
          <div className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-sky-400 animate-pulse flex items-center justify-center z-10 shadow-xl shadow-blue-500/40">
            <div className="absolute w-24 h-24 rounded-full border border-blue-500/30 animate-ping opacity-70"></div>
            <div className="absolute w-32 h-32 rounded-full border border-blue-500/20 animate-ping opacity-50" style={{ animationDelay: "0.5s" }}></div>
            <div className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-md shadow-sm"></div>
          </div>

          <div className="absolute w-[440px] h-[440px] rounded-full border border-blue-200/50"></div>

          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => (nodeRefs.current[item.id] = el)}
                className="absolute transition-all duration-700 cursor-pointer"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                <div
                  className={`absolute rounded-full -inset-1 ${isPulsing ? "animate-pulse duration-1000" : ""}`}
                  style={{
                    background: `radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0) 70%)`,
                    width: `${item.energy * 0.5 + 40}px`,
                    height: `${item.energy * 0.5 + 40}px`,
                    left: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                    top: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                  }}
                ></div>

                <div
                  className={`
                  w-14 h-14 rounded-full flex items-center justify-center
                  ${isExpanded ? "bg-blue-600 text-white" : isRelated ? "bg-blue-100 text-blue-600" : "bg-white text-slate-700 shadow-md"}
                  border-2 
                  ${isExpanded ? "border-blue-300 shadow-lg shadow-blue-500/40" : isRelated ? "border-blue-400 animate-pulse" : "border-slate-200 hover:border-blue-400 hover:text-blue-600"}
                  transition-all duration-300 transform
                  ${isExpanded ? "scale-125" : ""}
                `}
                >
                  <Icon size={24} />
                </div>

                <div
                  className={`
                  absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap
                  text-sm font-bold tracking-wide mt-2
                  transition-all duration-300 bg-white/80 px-2 py-0.5 rounded-md backdrop-blur-sm
                  ${isExpanded ? "text-blue-800 scale-110" : "text-slate-600"}
                `}
                >
                  {item.title}
                </div>

                {isExpanded && (
                  <Card className="absolute top-24 left-1/2 -translate-x-1/2 w-72 bg-white backdrop-blur-xl border-slate-200 shadow-2xl overflow-visible z-50">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-4 bg-blue-300"></div>
                    <CardHeader className="pb-2 bg-slate-50 rounded-t-lg border-b border-slate-100">
                      <div className="flex justify-between items-center">
                        <Badge className={`px-2 py-0.5 text-[10px] font-bold tracking-wider ${getStatusStyles(item.status)}`}>
                          PHASE {item.id}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg mt-2 font-bold text-slate-800">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 pt-4 leading-relaxed">
                      <p>{item.content}</p>

                      <div className="mt-5 pt-4 border-t border-slate-100/50">
                        <div className="flex justify-between items-center text-xs mb-2">
                          <span className="flex items-center text-slate-500 font-medium">
                            <Zap size={12} className="mr-1.5 text-blue-500" />
                            Value Delivery
                          </span>
                          <span className="font-mono font-bold text-blue-600">{item.energy}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-600" style={{ width: `${item.energy}%` }}></div>
                        </div>
                      </div>

                      {item.relatedIds.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-slate-100/50">
                          <div className="flex items-center mb-3">
                            <Link size={12} className="text-blue-400 mr-1.5" />
                            <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Next Steps</h4>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.relatedIds.map((relatedId) => {
                              const relatedItem = timelineData.find((i) => i.id === relatedId);
                              return (
                                <Button
                                  key={relatedId}
                                  variant="outline"
                                  size="sm"
                                  className="flex items-center h-7 px-3 py-0 text-xs rounded-full border-slate-200 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 hover:border-blue-200 transition-all font-medium shadow-sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleItem(relatedId);
                                  }}
                                >
                                  {relatedItem?.title}
                                  <ArrowRight size={10} className="ml-1.5 text-blue-400" />
                                </Button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
