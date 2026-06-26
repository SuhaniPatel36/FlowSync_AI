import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const NeuralBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 80;

    // Particles
    const COUNT = 280;
    const positions = new Float32Array(COUNT * 3);
    const nodeData: { vel: THREE.Vector3; originalPos: THREE.Vector3 }[] = [];

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * 200;
      const y = (Math.random() - 0.5) * 120;
      const z = (Math.random() - 0.5) * 60;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      nodeData.push({
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.02
        ),
        originalPos: new THREE.Vector3(x, y, z)
      });
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xffc801,
      size: 0.7,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geom, mat);
    scene.add(points);

    // Lines between close nodes
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xffc801,
      transparent: true,
      opacity: 0.06,
    });

    let linesMesh: THREE.LineSegments | null = null;

    const buildLines = () => {
      const linePositions: number[] = [];
      const pos = geom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = pos.getX(i) - pos.getX(j);
          const dy = pos.getY(i) - pos.getY(j);
          const dz = pos.getZ(i) - pos.getZ(j);
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 28) {
            linePositions.push(
              pos.getX(i), pos.getY(i), pos.getZ(i),
              pos.getX(j), pos.getY(j), pos.getZ(j)
            );
          }
        }
      }
      if (linesMesh) {
        scene.remove(linesMesh);
        linesMesh.geometry.dispose();
      }
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      linesMesh = new THREE.LineSegments(lineGeom, lineMat);
      scene.add(linesMesh);
    };

    buildLines();

    // Mouse interaction
    const mouse = new THREE.Vector2(9999, 9999);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points!.threshold = 5;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    canvas.addEventListener('mousemove', onMouseMove);

    let frame = 0;
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      frame++;

      const pos = geom.attributes.position as THREE.BufferAttribute;

      // Gentle mouse repel force
      raycaster.setFromCamera(mouse, camera);
      const mouseWorld = new THREE.Vector3();
      raycaster.ray.at(50, mouseWorld);

      for (let i = 0; i < COUNT; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);

        const dx = x - mouseWorld.x;
        const dy = y - mouseWorld.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 22) {
          const force = (22 - dist) / 22;
          nodeData[i].vel.x += (dx / dist) * force * 0.18;
          nodeData[i].vel.y += (dy / dist) * force * 0.18;
        }

        // Drift back to original
        nodeData[i].vel.x += (nodeData[i].originalPos.x - x) * 0.002;
        nodeData[i].vel.y += (nodeData[i].originalPos.y - y) * 0.002;

        nodeData[i].vel.multiplyScalar(0.94);

        pos.setXYZ(i, x + nodeData[i].vel.x, y + nodeData[i].vel.y, z + nodeData[i].vel.z);
      }
      pos.needsUpdate = true;

      // Rebuild lines every 4 frames for performance
      if (frame % 4 === 0) buildLines();

      // Very slow overall rotation
      points.rotation.y += 0.0008;
      if (linesMesh) linesMesh.rotation.y = points.rotation.y;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!canvas.parentElement) return;
      const w = canvas.parentElement.clientWidth;
      const h = canvas.parentElement.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0"
      style={{ display: 'block' }}
    />
  );
};
