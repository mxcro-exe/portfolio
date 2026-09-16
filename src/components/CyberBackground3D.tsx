import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const CyberBackground3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.z = 6.2;

    // 2. High-Performance Transparent WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // 3. Parent 3D Hologram Group (Moves & Tilts with Scroll & Mouse)
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Primary Holographic Wireframe Icosahedron (Cyan)
    const icoGeometry = new THREE.IcosahedronGeometry(2.4, 1);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x64f5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(icoGeometry, wireMaterial);
    hologramGroup.add(wireMesh);

    // Hologram Vertex Points at each junction
    const icoPointsMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 0.07,
      transparent: true,
      opacity: 0.75,
    });
    const icoPoints = new THREE.Points(icoGeometry, icoPointsMat);
    hologramGroup.add(icoPoints);

    // 4. Concentric Inner Geodesic Core in Neon Violet (Counter-Rotating)
    const innerIcoGeo = new THREE.IcosahedronGeometry(1.5, 0);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const innerMesh = new THREE.Mesh(innerIcoGeo, innerWireMat);
    hologramGroup.add(innerMesh);

    // 5. Dual-Tone Floating Plexus / Particle Field (Cyan & Neon Violet)
    const particleCount = Math.min(Math.floor((width * height) / 7000), 180);
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const cyanColor = new THREE.Color(0x00d4ff);
    const violetColor = new THREE.Color(0xa855f7);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 18;
      particlePositions[i + 1] = (Math.random() - 0.5) * 18;
      particlePositions[i + 2] = (Math.random() - 0.5) * 10;

      const mixedColor = Math.random() > 0.4 ? cyanColor : violetColor;
      particleColors[i] = mixedColor.r;
      particleColors[i + 1] = mixedColor.g;
      particleColors[i + 2] = mixedColor.b;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      vertexColors: true,
      size: 0.048,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 6. Interactive Mouse & Scroll Tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    let targetScrollY = 0;
    let currentScrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 0.8;
      targetMouseY = (e.clientY / height - 0.5) * 0.8;
    };

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollY = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // 7. Render Animation Loop (Slow, majestic, smooth)
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Smooth mouse lerp
      currentMouseX += (targetMouseX - currentMouseX) * 0.035;
      currentMouseY += (targetMouseY - currentMouseY) * 0.035;

      // Smooth scroll lerp
      currentScrollY += (targetScrollY - currentScrollY) * 0.04;

      // Move 3D hologram group dynamically with page scroll so it is visible through all sections
      hologramGroup.position.y = -currentScrollY * 3.8 + 0.2;
      hologramGroup.position.x = Math.sin(currentScrollY * Math.PI) * 0.6;

      // Slow, relaxing, smooth majestic rotation
      wireMesh.rotation.x += 0.00045;
      wireMesh.rotation.y += 0.00065;
      icoPoints.rotation.x = wireMesh.rotation.x;
      icoPoints.rotation.y = wireMesh.rotation.y;

      // Scroll-influenced rotation roll
      wireMesh.rotation.y += currentScrollY * 0.002;

      // Interactive mouse parallax tilt
      wireMesh.rotation.x += currentMouseY * 0.015;
      wireMesh.rotation.y += currentMouseX * 0.015;

      // Inner violet core counter-rotates slowly
      innerMesh.rotation.x -= 0.00055;
      innerMesh.rotation.y -= 0.00085;

      // Plexus particles slowly drift
      particles.rotation.y += 0.0002;
      particles.rotation.x += 0.0001;
      particles.position.y = -currentScrollY * 1.5;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Cleanup & Resource Disposal
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      icoGeometry.dispose();
      wireMaterial.dispose();
      icoPointsMat.dispose();
      innerIcoGeo.dispose();
      innerWireMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="cyber-clean-bg-canvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};
