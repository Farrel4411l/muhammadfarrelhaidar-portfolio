"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Cpu, Orbit } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

type ClusterKey = "all" | "rag" | "slm" | "enterprise";

interface ClusterConfig {
  key: ClusterKey;
  labelEn: string;
  labelId: string;
  hex: number;
  cssColor: string;
  metricTitle: string;
  metricValue: string;
  metricSubEn: string;
  metricSubId: string;
}

const CLUSTERS: ClusterConfig[] = [
  {
    key: "all",
    labelEn: "Unified Neural Core",
    labelId: "Inti Neural Terpadu",
    hex: 0x38bdf8,
    cssColor: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15",
    metricTitle: "Trainable ACV-RAG v3.0",
    metricValue: "0.9444 Faithfulness",
    metricSubEn: "16K Claim-Evidence Pairs • $0 Checker API • +40.75 pp P@10",
    metricSubId: "16.000 Pasangan Klaim • $0 Biaya API Checker • +40.75 pp P@10",
  },
  {
    key: "rag",
    labelEn: "Hybrid RRF & Agents",
    labelId: "Hybrid RRF & Multi-Agen",
    hex: 0x22d3ee,
    cssColor: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15",
    metricTitle: "BM25 + Dense + RRF",
    metricValue: "0.9100 Precision@10",
    metricSubEn: "False refusals reduced 24.78% → 0.43% on Indonesian entities",
    metricSubId: "False refusal entitas Nusantara turun tajam 24.78% → 0.43%",
  },
  {
    key: "slm",
    labelEn: "QLoRA & IndoBERT",
    labelId: "QLoRA & IndoBERT",
    hex: 0xa855f7,
    cssColor: "text-purple-300 border-purple-400/35 bg-purple-500/15",
    metricTitle: "Qwen2.5-7B 4-Bit QLoRA",
    metricValue: "96.1% Pass@1 • 5.24 GB",
    metricSubEn: "100% AST valid Pytest + IndoBERT +22.34 pp Neutral F1",
    metricSubId: "100% sintaks AST valid + IndoBERT +22.34 pp F1 Netral",
  },
  {
    key: "enterprise",
    labelEn: "Enterprise AI & HAKI",
    labelId: "Enterprise AI & HAKI",
    hex: 0x10b981,
    cssColor: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15",
    metricTitle: "HAKI #001610399 & TCRM",
    metricValue: "Registered IP + Gemini",
    metricSubEn: "WEB IC Copyright + Teknotama B2B CRM (43/43 JUnit Passed)",
    metricSubId: "Hak Cipta WEB IC + Teknotama B2B CRM (43/43 JUnit Lulus)",
  },
];

export default function NeuralCore3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetColorRef = useRef<THREE.Color>(new THREE.Color(0x38bdf8));
  const speedBoostRef = useRef<number>(1);
  const [activeCluster, setActiveCluster] = useState<ClusterKey>("all");
  const { t } = useLanguage();

  const currentConfig =
    CLUSTERS.find((c) => c.key === activeCluster) || CLUSTERS[0];

  const handleSelectCluster = (cluster: ClusterConfig) => {
    setActiveCluster(cluster.key);
    targetColorRef.current = new THREE.Color(cluster.hex);
    speedBoostRef.current = 2.4;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner Crystalline Neural Core (Wireframe Icosahedron + Glowing Core)
    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const innerSphereGeo = new THREE.IcosahedronGeometry(0.72, 2);
    const innerSphereMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerSphereMat);
    rootGroup.add(innerSphere);

    // 2. Two Tilted Orbital Rings (Representing Retrieval & Verification Planes)
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.014, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 7;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.012, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.z = Math.PI / 5;
    rootGroup.add(ring2);

    // 3. Synaptic Constellation Nodes & Connecting Filaments
    const NODE_COUNT = 54;
    const nodePositions: THREE.Vector3[] = [];
    const posArray = new Float32Array(NODE_COUNT * 3);

    for (let i = 0; i < NODE_COUNT; i++) {
      // Fibonacci sphere distribution for balanced 3D neural shell
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.75 + (i % 3) * 0.36;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      nodePositions.push(new THREE.Vector3(x, y, z));
      posArray[i * 3] = x;
      posArray[i * 3 + 1] = y;
      posArray[i * 3 + 2] = z;
    }

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      size: 0.085,
      transparent: true,
      opacity: 0.92,
    });
    const nodesPoints = new THREE.Points(nodesGeo, nodesMat);
    rootGroup.add(nodesPoints);

    // Build synaptic edges between nearby nodes
    const lineSegments: number[] = [];
    const edgePairs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 1.25) {
          lineSegments.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          if (edgePairs.length < 28) {
            edgePairs.push([nodePositions[i], nodePositions[j]]);
          }
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lineSegments, 3)
    );
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    rootGroup.add(linesMesh);

    // 4. Live Data-Packet Pulses Traveling Across Synaptic Edges
    const PACKET_COUNT = Math.min(18, edgePairs.length);
    const packetArray = new Float32Array(PACKET_COUNT * 3);
    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(packetArray, 3)
    );
    const packetMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.12,
      transparent: true,
      opacity: 0.95,
    });
    const packetPoints = new THREE.Points(packetGeo, packetMat);
    rootGroup.add(packetPoints);

    // Pointer / Drag interactivity
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

      if (isDragging) {
        dragOffsetY += (e.clientX - lastClientX) * 0.008;
        dragOffsetX += (e.clientY - lastClientY) * 0.008;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
      }
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Pause WebGL loop when scrolled out of viewport
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    let clock = 0;

    const renderFrame = () => {
      animId = window.requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      // Smoothly lerp cluster color
      coreMat.color.lerp(targetColorRef.current, 0.07);
      ring1Mat.color.lerp(targetColorRef.current, 0.07);
      linesMat.color.lerp(targetColorRef.current, 0.07);

      if (!prefersReducedMotion) {
        speedBoostRef.current = Math.max(1, speedBoostRef.current * 0.96);
        clock += 0.008 * speedBoostRef.current;

        rootGroup.rotation.y =
          clock * 0.55 + pointerX * 0.35 + dragOffsetY;
        rootGroup.rotation.x =
          Math.sin(clock * 0.4) * 0.15 + pointerY * 0.25 + dragOffsetX;

        innerSphere.rotation.y = -clock * 0.9;
        ring1.rotation.z = clock * 0.45;
        ring2.rotation.y = -clock * 0.35;

        // Update synaptic data packet positions along edges
        const attr = packetGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < PACKET_COUNT; i++) {
          const [a, b] = edgePairs[i];
          const tProg = (clock * 0.9 + i * 0.17) % 1;
          attr.setXYZ(
            i,
            a.x + (b.x - a.x) * tProg,
            a.y + (b.y - a.y) * tProg,
            a.z + (b.z - a.z) * tProg
          );
        }
        attr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      coreGeo.dispose();
      coreMat.dispose();
      innerSphereGeo.dispose();
      innerSphereMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#070b16]/90 to-[#04050a]/95 p-4 sm:p-5 shadow-[0_0_80px_rgba(56,189,248,0.12)] overflow-hidden">
      {/* Top 3D Telemetry Bar */}
      <div className="flex items-center justify-between gap-2 text-xs text-gray-300 mb-2 px-1">
        <span className="inline-flex items-center gap-1.5 font-mono text-cyan-300">
          <Orbit className="w-3.5 h-3.5" />
          <span>{t("INTERACTIVE 3D NEURAL GRAPH", "GRAF NEURAL 3D INTERAKTIF")}</span>
        </span>
        <span className="text-[11px] text-gray-400">
          {t("Drag / Hover to Orbit", "Geser / Arahkan Kursor")}
        </span>
      </div>

      {/* Three.js WebGL Mount */}
      <div
        ref={mountRef}
        aria-label="Interactive 3D AI Architecture Core"
        className="w-full h-[290px] sm:h-[340px] cursor-grab active:cursor-grabbing select-none"
      />

      {/* Interactive Cluster Selector Pills */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {CLUSTERS.map((cluster) => {
          const active = activeCluster === cluster.key;
          return (
            <button
              key={cluster.key}
              type="button"
              onClick={() => handleSelectCluster(cluster)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                active
                  ? cluster.cssColor
                  : "border-white/10 bg-white/[0.03] text-gray-300 hover:text-white hover:border-white/25"
              }`}
            >
              {t(cluster.labelEn, cluster.labelId)}
            </button>
          );
        })}
      </div>

      {/* Live Cluster Telemetry Readout Card */}
      <div className="p-3.5 rounded-2xl bg-black/55 border border-white/10 backdrop-blur-md flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
            {currentConfig.metricTitle}
          </p>
          <p className="text-base sm:text-lg font-bold text-white mt-0.5">
            {currentConfig.metricValue}
          </p>
          <p className="text-xs text-gray-300 mt-0.5">
            {t(currentConfig.metricSubEn, currentConfig.metricSubId)}
          </p>
        </div>
        <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-cyan-300 shrink-0">
          <Cpu className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
