import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MoodEmberFallback } from './MoodEmberFallback';

export interface MoodEmberCanvasProps {
  mood: 'tired' | 'healthy' | 'celebratory';
  emberMode?: 'liquid' | 'orb' | 'stellar';
}

export const MoodEmberCanvas: React.FC<MoodEmberCanvasProps> = ({ mood, emberMode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setUseFallback(true);
    }
  }, []);

  useEffect(() => {
    if (useFallback || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    // Lighting setup for hyper-realistic 3D glass & ember glow
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe3a63e, 2.5);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xe8432e, 4.0, 10);
    fillLight.position.set(-3, -2, 2);
    scene.add(fillLight);

    const coreLight = new THREE.PointLight(0xffaa00, 5.0, 8);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // Geometry & Physical Material
    const baseGeometry = new THREE.IcosahedronGeometry(1.25, 48);
    const posAttribute = baseGeometry.attributes.position;
    const originalPositions = posAttribute.array.slice();

    const getMoodColors = () => {
      if (mood === 'healthy') {
        return { color: '#2E8B57', emissive: '#4E9F6E', light: '#E3A63E' };
      } else if (mood === 'celebratory') {
        return { color: '#E8432E', emissive: '#F5C045', light: '#F07833' };
      } else {
        return { color: '#D95338', emissive: '#E3A63E', light: '#A03C28' };
      }
    };

    const colors = getMoodColors();

    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(colors.color),
      emissive: new THREE.Color(colors.emissive),
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transmission: 0.6,
      thickness: 1.0,
      wireframe: false,
    });

    const mesh = new THREE.Mesh(baseGeometry, material);
    scene.add(mesh);

    let animationFrameId: number;
    const timer = new THREE.Timer();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      timer.update();
      const time = timer.getElapsed();

      const effectiveMode = emberMode || (mood === 'tired' ? 'liquid' : mood === 'healthy' ? 'orb' : 'stellar');
      const amp = effectiveMode === 'liquid' ? 0.18 : effectiveMode === 'orb' ? 0.04 : 0.26;
      const freq = effectiveMode === 'liquid' ? 2.5 : effectiveMode === 'orb' ? 1.5 : 4.5;

      const positions = posAttribute.array;
      for (let i = 0; i < positions.length; i += 3) {
        const ox = originalPositions[i];
        const oy = originalPositions[i + 1];
        const oz = originalPositions[i + 2];

        const len = Math.sqrt(ox * ox + oy * oy + oz * oz);
        const nx = ox / len;
        const ny = oy / len;
        const nz = oz / len;

        const displacement =
          Math.sin(nx * freq + time * 1.8) *
          Math.cos(ny * freq + time * 1.5) *
          Math.sin(nz * freq + time * 2.0) *
          amp;

        positions[i] = ox + nx * displacement;
        positions[i + 1] = oy + ny * displacement;
        positions[i + 2] = oz + nz * displacement;
      }

      posAttribute.needsUpdate = true;
      baseGeometry.computeVertexNormals();

      mesh.rotation.y = time * 0.25;
      mesh.rotation.x = time * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      timer.dispose();
      window.removeEventListener('resize', handleResize);
      baseGeometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mood, emberMode, useFallback]);

  if (useFallback) {
    return <MoodEmberFallback mood={mood} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[500px] md:h-[600px] flex items-center justify-center pointer-events-none"
    />
  );
};

