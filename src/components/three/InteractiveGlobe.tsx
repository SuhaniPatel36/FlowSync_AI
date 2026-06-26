import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const InteractiveGlobe = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; label: string } | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    camera.position.z = 3.2;

    // Globe base
    const globeGeom = new THREE.SphereGeometry(1, 64, 64);
    const globeMat = new THREE.MeshBasicMaterial({
      color: 0x0d1a21,
      transparent: true,
      opacity: 0.95,
    });
    const globe = new THREE.Mesh(globeGeom, globeMat);
    scene.add(globe);

    // Wireframe overlay
    const wireGeom = new THREE.SphereGeometry(1.002, 28, 28);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffc801,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    scene.add(new THREE.Mesh(wireGeom, wireMat));

    // Glowing outer shell
    const shellGeom = new THREE.SphereGeometry(1.04, 32, 32);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xffc801,
      transparent: true,
      opacity: 0.035,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(shellGeom, shellMat));

    // Data hotspots on globe surface
    const hotspots = [
      { lat: 40.7, lon: -74.0, label: '🇺🇸 New York — 4.2M flows/day' },
      { lat: 51.5, lon: -0.1, label: '🇬🇧 London — 2.1M flows/day' },
      { lat: 35.7, lon: 139.7, label: '🇯🇵 Tokyo — 3.5M flows/day' },
      { lat: 28.6, lon: 77.2, label: '🇮🇳 Delhi — 1.8M flows/day' },
      { lat: -23.5, lon: -46.6, label: '🇧🇷 São Paulo — 900K flows/day' },
      { lat: 1.3, lon: 103.8, label: '🇸🇬 Singapore — 2.8M flows/day' },
      { lat: 48.8, lon: 2.3, label: '🇫🇷 Paris — 1.2M flows/day' },
    ];

    const toXYZ = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    };

    const dotObjects: { mesh: THREE.Mesh; label: string; pos: THREE.Vector3 }[] = [];

    hotspots.forEach(({ lat, lon, label }) => {
      const pos = toXYZ(lat, lon, 1.01);

      const dotGeom = new THREE.SphereGeometry(0.022, 8, 8);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xffc801 });
      const dot = new THREE.Mesh(dotGeom, dotMat);
      dot.position.copy(pos);
      globe.add(dot);

      // Pulse ring
      const ringGeom = new THREE.TorusGeometry(0.04, 0.005, 6, 20);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff9932, transparent: true, opacity: 0.7 });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      globe.add(ring);

      dotObjects.push({ mesh: dot, label, pos });
    });

    // Arc connections between hotspots
    const arcMat = new THREE.LineBasicMaterial({ color: 0xffc801, transparent: true, opacity: 0.3 });
    const connections = [[0, 1], [1, 5], [2, 5], [3, 5], [0, 3], [1, 6], [4, 0]];
    connections.forEach(([a, b]) => {
      const p1 = toXYZ(hotspots[a].lat, hotspots[a].lon, 1.01);
      const p2 = toXYZ(hotspots[b].lat, hotspots[b].lon, 1.01);
      const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(1.35);
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const arcGeom = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
      globe.add(new THREE.Line(arcGeom, arcMat));
    });

    // Mouse drag rotation
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let rotVel = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      rotVel.x = dy * 0.005;
      rotVel.y = dx * 0.005;
      prevMouse = { x: e.clientX, y: e.clientY };

      // Tooltip hit test
      const rect = renderer.domElement.getBoundingClientRect();
      const mouse2D = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse2D, camera);
      const hits = raycaster.intersectObjects(dotObjects.map(d => d.mesh));
      if (hits.length > 0) {
        const hit = dotObjects.find(d => d.mesh === hits[0].object);
        if (hit) setTooltip({ x: e.clientX - rect.left, y: e.clientY - rect.top, label: hit.label });
      } else {
        setTooltip(null);
      }
    };
    const onMouseUp = () => { isDragging = false; };

    // Touch support
    const onTouchStart = (e: TouchEvent) => {
      isDragging = true;
      prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      const dx = e.touches[0].clientX - prevMouse.x;
      const dy = e.touches[0].clientY - prevMouse.y;
      rotVel.x = dy * 0.005;
      rotVel.y = dx * 0.005;
      prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: true });
    renderer.domElement.addEventListener('touchend', onMouseUp);

    let t = 0;
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.01;

      if (!isDragging) {
        globe.rotation.y += 0.003;
        rotVel.x *= 0.9;
        rotVel.y *= 0.9;
      } else {
        globe.rotation.x += rotVel.x;
        globe.rotation.y += rotVel.y;
      }

      // Pulse rings
      dotObjects.forEach(({ mesh }, i) => {
        const phase = t + i * 0.8;
        const scale = 1 + Math.sin(phase * 2) * 0.3;
        if (mesh.parent) {
          const ring = mesh.parent.children.find((_c, ci) => ci === dotObjects.indexOf({ mesh } as any) * 2 + 1);
          if (ring) ring.scale.setScalar(scale);
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      renderer.setSize(nw, nh);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={mountRef} className="w-full h-full relative cursor-grab active:cursor-grabbing">
      {tooltip && (
        <div
          className="absolute z-20 pointer-events-none bg-[#172B36]/95 border border-[#FFC801]/40 rounded-xl px-3 py-2 text-xs font-[JetBrains_Mono] text-[#F1F6F4] shadow-xl whitespace-nowrap"
          style={{ left: tooltip.x + 12, top: tooltip.y - 10 }}
        >
          {tooltip.label}
        </div>
      )}
    </div>
  );
};
