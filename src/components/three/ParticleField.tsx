import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props {
  color?: number;
  count?: number;
  className?: string;
}

export const ParticleField = ({ color = 0xffc801, count = 120, className = '' }: Props) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 400;
    const h = mount.clientHeight || 300;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 500);
    camera.position.z = 60;

    // Random positions in a disc shape
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 45 + 5;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color,
      size: 0.55,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geom, mat);
    scene.add(points);

    let animId: number;
    let t = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.005;

      const pos = geom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        pos.setX(i, pos.getX(i) + velocities[i * 3]);
        pos.setY(i, pos.getY(i) + velocities[i * 3 + 1]);
        pos.setZ(i, pos.getZ(i) + velocities[i * 3 + 2]);

        // Bounce bounds
        if (Math.abs(pos.getX(i)) > 50) velocities[i * 3] *= -1;
        if (Math.abs(pos.getY(i)) > 20) velocities[i * 3 + 1] *= -1;
        if (Math.abs(pos.getZ(i)) > 50) velocities[i * 3 + 2] *= -1;
      }
      pos.needsUpdate = true;

      points.rotation.y = t * 0.1;
      mat.opacity = 0.5 + Math.sin(t) * 0.15;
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
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [color, count]);

  return <div ref={mountRef} className={`w-full h-full ${className}`} />;
};
