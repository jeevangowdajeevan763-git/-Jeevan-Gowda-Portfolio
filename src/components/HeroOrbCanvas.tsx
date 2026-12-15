import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroOrbCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    const onContextLost = (e: Event) => e.preventDefault();
    canvas.addEventListener('webglcontextlost', onContextLost);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.4 : 2)
    );
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 7.6);

    const hemi = new THREE.HemisphereLight(0x60a5fa, 0x1e1b4b, 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.7);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 4.2, 16);
    violetLight.position.set(-4, -3, 3);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x00e5ff, 3.6, 16);
    cyanLight.position.set(4, 3, 2);
    scene.add(cyanLight);

    // Composite Kinetic Orbital Astrolabe Group (frames the portrait halo)
    const astrolabe = new THREE.Group();
    scene.add(astrolabe);

    const ringGeoOuter = new THREE.TorusGeometry(2.65, 0.018, 14, 120);
    const ringMatCyan = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.42,
      metalness: 0.9,
      roughness: 0.16,
    });
    const outerRing = new THREE.Mesh(ringGeoOuter, ringMatCyan);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.12;
    astrolabe.add(outerRing);

    const ringGeoMid = new THREE.TorusGeometry(2.38, 0.015, 14, 110);
    const ringMatViolet = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.38,
      metalness: 0.88,
      roughness: 0.2,
    });
    const midRing = new THREE.Mesh(ringGeoMid, ringMatViolet);
    midRing.rotation.x = -Math.PI * 0.28;
    midRing.rotation.y = Math.PI * 0.4;
    astrolabe.add(midRing);

    const ringGeoInner = new THREE.TorusGeometry(2.12, 0.012, 12, 96);
    const ringMatIce = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x60a5fa,
      emissiveIntensity: 0.28,
      metalness: 0.85,
      roughness: 0.22,
    });
    const innerRing = new THREE.Mesh(ringGeoInner, ringMatIce);
    innerRing.rotation.y = -Math.PI * 0.22;
    innerRing.rotation.z = Math.PI * 0.15;
    astrolabe.add(innerRing);

    const cageGeo = new THREE.IcosahedronGeometry(2.5, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const geodesicCage = new THREE.Mesh(cageGeo, cageMat);
    astrolabe.add(geodesicCage);

    // 4 Orbiting Beacon Nodes along the Outer Halo
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMatCyan = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.85,
      metalness: 0.85,
      roughness: 0.15,
    });
    const nodeMatViolet = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.8,
      metalness: 0.85,
      roughness: 0.18,
    });

    const orbitNodes: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(nodeGeo, i % 2 === 0 ? nodeMatCyan : nodeMatViolet);
      const angle = (i / 4) * Math.PI * 2;
      m.position.set(Math.cos(angle) * 2.65, Math.sin(angle) * 2.65, 0);
      outerRing.add(m);
      orbitNodes.push(m);
    }

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    let simTime = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 90);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);

      if (isVisible && !document.hidden) {
        if (!reducedMotion) {
          simTime += delta;
        }
        smoothX = THREE.MathUtils.damp(smoothX, pointerX, 3.5, delta);
        smoothY = THREE.MathUtils.damp(smoothY, pointerY, 3.5, delta);

        outerRing.rotation.z = simTime * 0.24;
        midRing.rotation.z = -simTime * 0.18;
        innerRing.rotation.x = simTime * 0.21;
        geodesicCage.rotation.y = simTime * 0.1;
        geodesicCage.rotation.x = Math.sin(simTime * 0.15) * 0.15;

        orbitNodes.forEach((n, idx) => {
          n.rotation.x = simTime * 1.2 + idx;
          n.rotation.y = simTime * 1.5;
        });

        astrolabe.rotation.y = smoothX * 0.25;
        astrolabe.rotation.x = smoothY * 0.18;

        renderer.render(scene, camera);
      }

      if (!reducedMotion) {
        if (isSoftwareGl) afterDraw(tick);
        else frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      ringGeoOuter.dispose();
      ringGeoMid.dispose();
      ringGeoInner.dispose();
      cageGeo.dispose();
      nodeGeo.dispose();
      ringMatCyan.dispose();
      ringMatViolet.dispose();
      ringMatIce.dispose();
      cageMat.dispose();
      nodeMatCyan.dispose();
      nodeMatViolet.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-12 sm:-inset-16 z-0 opacity-90"
    />
  );
}
