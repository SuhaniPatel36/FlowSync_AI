import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props {
  color?: number;
  size?: number;
  speed?: number;
}

export const FloatingDataOrb = ({ color = 0xffc801, size = 3.5, speed = 0.4 }: Props) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 120;
    const h = mount.clientHeight || 120;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.z = 12;

    // Icosahedron wireframe
    const geom = new THREE.IcosahedronGeometry(size, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireMesh = new THREE.Mesh(geom, wireMat);
    scene.add(wireMesh);

    // Inner solid sphere with glow
    const innerGeom = new THREE.SphereGeometry(size * 0.45, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.15,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    scene.add(innerMesh);

    // Ring
    const ringGeom = new THREE.TorusGeometry(size * 0.9, 0.06, 8, 60);
    const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.rotation.x = Math.PI / 2.5;
    scene.add(ring);

    // Floating particles around sphere
    const particleCount = 40;
    const pGeom = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = size * (1.3 + Math.random() * 0.9);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color, size: 0.1, transparent: true, opacity: 0.8 });
    const particlesMesh = new THREE.Points(pGeom, pMat);
    scene.add(particlesMesh);

    let t = 0;
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.01 * speed;

      wireMesh.rotation.x = t * 0.4;
      wireMesh.rotation.y = t * 0.7;
      ring.rotation.z = t * 0.3;
      particlesMesh.rotation.y = t * 0.2;
      particlesMesh.rotation.x = t * 0.1;

      // Pulse scale
      const pulse = 1 + Math.sin(t * 2) * 0.04;
      innerMesh.scale.setScalar(pulse);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [color, size, speed]);

  return <div ref={mountRef} className="w-full h-full" />;
};
