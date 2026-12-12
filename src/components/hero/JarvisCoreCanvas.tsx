import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface JarvisCoreCanvasProps {
  reducedMotion: boolean;
}

interface ExpandableElement {
  mesh: THREE.Object3D;
  basePos: THREE.Vector3;
  radialDir: THREE.Vector3;
  separation: number;
  phase: number;
  spin: THREE.Vector3;
}

function createSphericalCircuitGeometry(
  radius: number,
  traceCount: number,
  segmentsPerTrace: number
): { lineGeo: THREE.BufferGeometry; nodePositions: Float32Array } {
  const positions: number[] = [];
  const nodes: number[] = [];

  for (let i = 0; i < traceCount; i++) {
    let phi = Math.acos(1 - (2 * (i + 0.5)) / traceCount);
    let theta = Math.PI * (1 + Math.sqrt(5)) * i;

    for (let s = 0; s < segmentsPerTrace; s++) {
      const p1 = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );

      if (s % 2 === 0) {
        theta += (i % 2 === 0 ? 1 : -1) * (0.14 + (s % 3) * 0.06);
      } else {
        phi = Math.max(
          0.18,
          Math.min(Math.PI - 0.18, phi + (i % 3 === 0 ? 1 : -1) * 0.12)
        );
      }

      const p2 = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );

      positions.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);

      if (s === 0 || s === segmentsPerTrace - 1 || s % 3 === 0) {
        nodes.push(p2.x, p2.y, p2.z);
      }
    }
  }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return { lineGeo, nodePositions: new Float32Array(nodes) };
}

function createRadialTickRing(
  innerR: number,
  outerR: number,
  tickCount: number,
  majorEvery: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const isMajor = i % majorEvery === 0;
    const r2 = isMajor ? outerR + 0.05 : outerR;
    positions.push(
      Math.cos(angle) * innerR,
      Math.sin(angle) * innerR,
      0,
      Math.cos(angle) * r2,
      Math.sin(angle) * r2,
      0
    );
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

export function JarvisCoreCanvas({ reducedMotion }: JarvisCoreCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 7.2);

    const ambient = new THREE.AmbientLight(0xeef6ff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rimLight.position.set(-5, -3, 2);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight(0x2563eb, 4.5, 9);
    corePointLight.position.set(0, 0, 0);
    scene.add(corePointLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const navyMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.85,
    });
    const blueMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x1e40af,
      emissiveIntensity: 0.45,
      roughness: 0.22,
      metalness: 0.72,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.88,
      roughness: 0.15,
      metalness: 0.35,
    });
    const translucentPanelMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.32,
      roughness: 0.12,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    materials.push(navyMetalMat, blueMetalMat, cyanGlowMat, translucentPanelMat);

    const nucleusGroup = new THREE.Group();
    rootGroup.add(nucleusGroup);

    const innerCoreGeo = new THREE.SphereGeometry(0.22, 24, 24);
    const innerCoreMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    nucleusGroup.add(innerCore);
    geometries.push(innerCoreGeo);
    materials.push(innerCoreMat);

    const haloCoreGeo = new THREE.IcosahedronGeometry(0.38, 2);
    const haloCoreMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
      transparent: true,
      opacity: 0.52,
      roughness: 0.15,
      depthWrite: false,
    });
    const haloCore = new THREE.Mesh(haloCoreGeo, haloCoreMat);
    nucleusGroup.add(haloCore);
    geometries.push(haloCoreGeo);
    materials.push(haloCoreMat);

    const glassShellGeo = new THREE.SphereGeometry(0.62, 32, 32);
    const glassShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.08,
      transmission: 0.45,
      ior: 1.45,
      depthWrite: false,
    });
    const glassShell = new THREE.Mesh(glassShellGeo, glassShellMat);
    nucleusGroup.add(glassShell);
    geometries.push(glassShellGeo);
    materials.push(glassShellMat);

    const innerCircuitGroup = new THREE.Group();
    rootGroup.add(innerCircuitGroup);

    const innerCircuitData = createSphericalCircuitGeometry(
      0.86,
      isMobile ? 28 : 44,
      isMobile ? 5 : 7
    );
    const innerCircuitMat = new THREE.LineBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.72,
    });
    innerCircuitGroup.add(new THREE.LineSegments(innerCircuitData.lineGeo, innerCircuitMat));
    geometries.push(innerCircuitData.lineGeo);
    materials.push(innerCircuitMat);

    const innerNodesGeo = new THREE.BufferGeometry();
    innerNodesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(innerCircuitData.nodePositions, 3)
    );
    const innerNodesMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      size: 0.04,
      transparent: true,
      opacity: 0.95,
    });
    innerCircuitGroup.add(new THREE.Points(innerNodesGeo, innerNodesMat));
    geometries.push(innerNodesGeo);
    materials.push(innerNodesMat);

    const middleLayerGroup = new THREE.Group();
    rootGroup.add(middleLayerGroup);

    const tickRing1Geo = createRadialTickRing(1.02, 1.12, isMobile ? 48 : 72, 6);
    const tickRing1Mat = new THREE.LineBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.65,
    });
    const tickRing1 = new THREE.LineSegments(tickRing1Geo, tickRing1Mat);
    tickRing1.rotation.set(0.55, 0.25, 0);
    middleLayerGroup.add(tickRing1);
    geometries.push(tickRing1Geo);
    materials.push(tickRing1Mat);

    const tickRing2Geo = createRadialTickRing(1.18, 1.27, isMobile ? 40 : 64, 4);
    const tickRing2Mat = new THREE.LineBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.75,
    });
    const tickRing2 = new THREE.LineSegments(tickRing2Geo, tickRing2Mat);
    tickRing2.rotation.set(-0.75, 0.65, 0.3);
    middleLayerGroup.add(tickRing2);
    geometries.push(tickRing2Geo);
    materials.push(tickRing2Mat);

    const midArcGeo = new THREE.TorusGeometry(1.16, 0.016, 8, 24, Math.PI * 0.28);
    geometries.push(midArcGeo);
    const midArcs: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(midArcGeo, i % 2 === 0 ? navyMetalMat : blueMetalMat);
      m.rotation.set(i * 0.65, i * 1.05, i * 0.4);
      middleLayerGroup.add(m);
      midArcs.push(m);
    }

    const outerCircuitGroup = new THREE.Group();
    rootGroup.add(outerCircuitGroup);

    const outerCircuitData = createSphericalCircuitGeometry(
      1.44,
      isMobile ? 36 : 58,
      isMobile ? 5 : 8
    );
    const outerCircuitMat = new THREE.LineBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.58,
    });
    outerCircuitGroup.add(new THREE.LineSegments(outerCircuitData.lineGeo, outerCircuitMat));
    geometries.push(outerCircuitData.lineGeo);
    materials.push(outerCircuitMat);

    const outerNodesGeo = new THREE.BufferGeometry();
    outerNodesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(outerCircuitData.nodePositions, 3)
    );
    const outerNodesMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.036,
      transparent: true,
      opacity: 0.85,
    });
    outerCircuitGroup.add(new THREE.Points(outerNodesGeo, outerNodesMat));
    geometries.push(outerNodesGeo);
    materials.push(outerNodesMat);

    const fragmentsGroup = new THREE.Group();
    rootGroup.add(fragmentsGroup);
    const expandables: ExpandableElement[] = [];

    const ribGeo = new THREE.TorusGeometry(1.62, 0.022, 8, 26, Math.PI * 0.22);
    const thinArcGeo = new THREE.TorusGeometry(1.74, 0.012, 8, 24, Math.PI * 0.3);
    geometries.push(ribGeo, thinArcGeo);

    const ribCount = isMobile ? 8 : 12;
    for (let i = 0; i < ribCount; i++) {
      const isThin = i % 2 === 1;
      const mat = i % 3 === 0 ? blueMetalMat : i % 3 === 1 ? navyMetalMat : cyanGlowMat;
      const mesh = new THREE.Mesh(isThin ? thinArcGeo : ribGeo, mat);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / ribCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      mesh.rotation.set(phi, theta, i * 0.5);

      const radialDir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta)
      ).normalize();

      fragmentsGroup.add(mesh);
      expandables.push({
        mesh,
        basePos: new THREE.Vector3(0, 0, 0),
        radialDir,
        separation: 0.11 + (i % 3) * 0.03,
        phase: i * 0.9,
        spin: new THREE.Vector3(0, 0, 0),
      });
    }

    const plateGeo = new THREE.BoxGeometry(0.16, 0.075, 0.018);
    const microChipGeo = new THREE.BoxGeometry(0.08, 0.08, 0.018);
    geometries.push(plateGeo, microChipGeo);

    const fragCount = isMobile ? 14 : 24;
    for (let i = 0; i < fragCount; i++) {
      const isChip = i % 3 === 0;
      const mat =
        i % 4 === 0
          ? cyanGlowMat
          : i % 4 === 1
          ? translucentPanelMat
          : i % 4 === 2
          ? navyMetalMat
          : blueMetalMat;

      const mesh = new THREE.Mesh(isChip ? microChipGeo : plateGeo, mat);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / fragCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.68 + (i % 4) * 0.09;

      const basePos = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      const radialDir = basePos.clone().normalize();
      mesh.position.copy(basePos);
      mesh.lookAt(0, 0, 0);

      fragmentsGroup.add(mesh);
      expandables.push({
        mesh,
        basePos,
        radialDir,
        separation: 0.12 + (i % 3) * 0.05,
        phase: i * 0.65,
        spin: new THREE.Vector3(0.002, 0.003, 0),
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    let isHovered = false;
    let hoverProgress = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerEnter = () => {
      isHovered = true;
    };

    const handlePointerLeave = () => {
      isHovered = false;
      pointerX = 0;
      pointerY = 0;
    };

    if (!isMobile) {
      container.addEventListener('pointermove', handlePointerMove);
      container.addEventListener('pointerenter', handlePointerEnter);
      container.addEventListener('pointerleave', handlePointerLeave);
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const clock = new THREE.Clock();

    const renderFrame = (elapsed: number) => {
      const targetHover = isHovered && !reducedMotion ? 1 : 0;
      hoverProgress += (targetHover - hoverProgress) * 0.065;

      const targetRotY = isHovered && !reducedMotion ? pointerX * 0.45 : 0;
      const targetRotX = isHovered && !reducedMotion ? pointerY * 0.34 : 0;
      currentRotY += (targetRotY - currentRotY) * 0.055;
      currentRotX += (targetRotX - currentRotX) * 0.055;

      rootGroup.rotation.y = currentRotY + (reducedMotion ? 0.35 : elapsed * 0.11);
      rootGroup.rotation.x =
        currentRotX + (reducedMotion ? 0.18 : Math.sin(elapsed * 0.3) * 0.07);

      const pulse = reducedMotion ? 0 : Math.sin(elapsed * 2.2) * 0.045;
      innerCore.scale.setScalar(1 + pulse + hoverProgress * 0.1);
      haloCore.scale.setScalar(1 + pulse * 1.2 + hoverProgress * 0.12);
      haloCoreMat.emissiveIntensity = 1.4 + hoverProgress * 0.75;
      corePointLight.intensity = 4.5 + hoverProgress * 2.2;

      innerCircuitGroup.rotation.y = -elapsed * 0.22;
      innerCircuitGroup.rotation.x = elapsed * 0.12;
      innerCircuitGroup.scale.setScalar(1 + hoverProgress * 0.04);

      middleLayerGroup.rotation.y = elapsed * 0.16;
      middleLayerGroup.rotation.z = -elapsed * 0.1;
      middleLayerGroup.scale.setScalar(1 + hoverProgress * 0.055);
      if (!reducedMotion) {
        tickRing1.rotation.z += 0.0025;
        tickRing2.rotation.z -= 0.0032;
        midArcs.forEach((arc, idx) => {
          arc.rotation.z += idx % 2 === 0 ? 0.002 : -0.0025;
        });
      }

      outerCircuitGroup.rotation.y = -elapsed * 0.09;
      outerCircuitGroup.rotation.z = elapsed * 0.06;
      outerCircuitGroup.scale.setScalar(1 + hoverProgress * 0.035);

      for (const item of expandables) {
        const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.3 + item.phase) * 0.022;
        const offset = item.separation * hoverProgress + bob;
        item.mesh.position.copy(item.basePos).addScaledVector(item.radialDir, offset);
      }

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0);
    } else {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible || !isTabActive) return;
        renderFrame(clock.getElapsedTime());
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (!isMobile) {
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerenter', handlePointerEnter);
        container.removeEventListener('pointerleave', handlePointerLeave);
      }
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#0F172A]/35">
          <div className="h-44 w-44 rounded-full border border-[#1D4ED8]/50" />
          <div className="h-28 w-28 rounded-full border border-dashed border-[#0EA5E9]/60" />
          <div className="absolute h-12 w-12 rounded-full bg-gradient-to-br from-[#7DD3FC] to-[#1D4ED8] shadow-[0_0_24px_rgba(29,78,216,0.45)]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
