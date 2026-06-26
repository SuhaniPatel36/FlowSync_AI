import React, { useEffect, useRef } from 'react';
import { Container } from '../common/Container';
import { ArrowRight, Sparkles, PhoneCall } from 'lucide-react';
import * as THREE from 'three';

const MiniParticles = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const w = mount.clientWidth, h = mount.clientHeight;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 200);
    camera.position.z = 60;

    const count = 150;
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
      vel[i * 3] = (Math.random() - 0.5) * 0.06;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.06;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xffc801, size: 0.6, transparent: true, opacity: 0.5 });
    const points = new THREE.Points(geom, mat);
    scene.add(points);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const p = geom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        p.setX(i, p.getX(i) + vel[i * 3]);
        p.setY(i, p.getY(i) + vel[i * 3 + 1]);
        if (Math.abs(p.getX(i)) > 60) vel[i * 3] *= -1;
        if (Math.abs(p.getY(i)) > 30) vel[i * 3 + 1] *= -1;
      }
      p.needsUpdate = true;
      points.rotation.y += 0.001;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);
  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
};

export const FinalCta: React.FC = () => (
  <section id="final-cta" className="py-32 relative overflow-hidden bg-[#0d1a21] border-t border-[#244655]">
    <div className="absolute inset-0 pointer-events-none">
      <MiniParticles />
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-gradient-to-r from-[#FFC801]/12 to-[#FF9932]/8 blur-[100px] pointer-events-none" />

    <Container className="relative z-10">
      <div className="max-w-4xl mx-auto text-center space-y-8 p-10 md:p-20 rounded-3xl border border-[#244655]/80 bg-[#0d1a21]/70 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF9932]/40 to-transparent" />

        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#FFC801]/20 to-[#FF9932]/10 border border-[#FFC801]/30 text-[#FFC801] shadow-lg shadow-[#FFC801]/10">
          <Sparkles className="h-7 w-7 animate-pulse" />
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F1F6F4] leading-tight font-[JetBrains_Mono]">
            Your Data Should Work for <span className="bg-gradient-to-r from-[#FFC801] to-[#FF9932] bg-clip-text text-transparent">You.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#89a5ad] max-w-2xl mx-auto leading-relaxed">
            Automate repetitive tasks, uncover faster insights, and give your team more time to focus on actual strategic growth. Connect your workspace in under five minutes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Waitlist' } }))}
            className="group glow-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FFC801] to-[#FF9932] px-10 py-4 text-base font-extrabold text-[#172B36] shadow-xl shadow-[#FFC801]/20 hover:shadow-[#FFC801]/40 hover:scale-105 active:scale-95 transition-all font-[JetBrains_Mono] cursor-pointer"
          >
            Start Automating Free
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Demo' } }))}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[#244655] bg-[#172B36]/60 hover:bg-[#1c333f] hover:border-[#FFC801]/30 px-10 py-4 text-base font-semibold text-[#D9E8E2] hover:text-white transition-all backdrop-blur-sm cursor-pointer"
          >
            <PhoneCall className="h-4.5 w-4.5 text-[#FFC801]" />
            Book a Custom Demo
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-[#89a5ad] font-[JetBrains_Mono]">
          {['Free 14-day trial', 'No credit card required', 'Cancel anytime', 'SOC2 Compliant'].map(t => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="text-[#FFC801]">✓</span> {t}
            </span>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
