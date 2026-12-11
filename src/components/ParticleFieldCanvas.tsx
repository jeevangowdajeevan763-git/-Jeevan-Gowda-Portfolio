import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

export function ParticleFieldCanvas() {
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
        antialias: false,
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
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.4 : 1.75)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.z = 12;

    const count = isMobile ? 340 : 720;
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#8B5CF6'), // electric violet
      new THREE.Color('#00E5FF'), // neon cyan
      new THREE.Color('#60A5FA'), // icy blue
      new THREE.Color('#A78BFA'), // soft lavender
      new THREE.Color('#94a3b8'), // soft slate
    ];

    for (let i = 0; i < count; i++) {
      const bx = (Math.random() - 0.5) * 34;
      const by = (Math.random() - 0.5) * 26;
      const bz = (Math.random() - 0.5) * 20;

      basePositions[i * 3] = bx;
      basePositions[i * 3 + 1] = by;
      basePositions[i * 3 + 2] = bz;

      positions[i * 3] = bx;
      positions[i * 3 + 1] = by;
      positions[i * 3 + 2] = bz;

      phases[i] = Math.random() * Math.PI * 2;

      const r = Math.random();
      const c =
        r < 0.26
          ? palette[0]
          : r < 0.5
          ? palette[1]
          : r < 0.72
          ? palette[2]
          : r < 0.86
          ? palette[3]
          : palette[4];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let scrollFactor = 0;
    let smoothScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollFactor = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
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
      const elapsed = clock.getElapsedTime();

      if (!document.hidden) {
        smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerX, 3.2, delta);
        smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerY, 3.2, delta);
        smoothScroll = THREE.MathUtils.damp(smoothScroll, scrollFactor, 4.0, delta);

        const posAttr = geometry.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const cursorWorldX = smoothPointerX * 11;
        const cursorWorldY = -smoothPointerY * 7;

        for (let i = 0; i < count; i++) {
          const bx = basePositions[i * 3];
          const by = basePositions[i * 3 + 1];
          const bz = basePositions[i * 3 + 2];
          const ph = phases[i];

          const floatX = Math.sin(elapsed * 0.35 + ph) * 0.22;
          const floatY = Math.cos(elapsed * 0.28 + ph) * 0.22 + smoothScroll * 3.5;
          let px = bx + floatX;
          let py = ((by + floatY + 13) % 26) - 13;

          const dx = px - cursorWorldX;
          const dy = py - cursorWorldY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18 && distSq > 0.001) {
            const push = (1 - distSq / 18) * 0.85;
            const inv = 1 / Math.sqrt(distSq);
            px += dx * inv * push;
            py += dy * inv * push;
          }

          arr[i * 3] = px;
          arr[i * 3 + 1] = py;
          arr[i * 3 + 2] = bz + Math.sin(elapsed * 0.25 + ph + smoothScroll * 4) * 0.35;
        }
        posAttr.needsUpdate = true;

        points.rotation.y = elapsed * 0.018 + smoothScroll * 0.45;
        points.rotation.x = Math.sin(elapsed * 0.04) * 0.05 - smoothScroll * 0.14;

        camera.position.x = THREE.MathUtils.damp(camera.position.x, smoothPointerX * 0.85, 2.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, -smoothPointerY * 0.55, 2.5, delta);
        camera.lookAt(0, 0, 0);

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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      geometry.dispose();
      material.dispose();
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
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
    />
  );
}
