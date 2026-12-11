import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface CinematicIntroProps {
  onComplete: () => void;
}

type IntroPhase = 'gather' | 'burst' | 'orbit' | 'sweep' | 'fadeout';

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

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<IntroPhase>('gather');
  const [webglFallback, setWebglFallback] = useState(false);
  const completedRef = useRef(false);

  // Automatic ~5-second choreography — zero buttons or clicks required
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setPhase('orbit');
      const tShort = window.setTimeout(() => {
        setPhase('fadeout');
      }, 950);
      const tEnd = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, 1500);
      return () => {
        window.clearTimeout(tShort);
        window.clearTimeout(tEnd);
      };
    }

    const t1 = window.setTimeout(() => setPhase('burst'), 950);
    const t2 = window.setTimeout(() => setPhase('orbit'), 2000);
    const t3 = window.setTimeout(() => setPhase('sweep'), 3000);
    const t4 = window.setTimeout(() => setPhase('fadeout'), 4300);
    const t5 = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 5000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [onComplete]);

  // Three.js Electric-Violet, Neon-Cyan & Icy-Blue Digital Energy Choreography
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
      setWebglFallback(true);
      return;
    }

    const canvas = renderer.domElement;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    const onContextRestored = () => setWebglFallback(false);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 1);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120
    );
    camera.position.set(0, 0, isMobile ? 10.5 : 8.5);

    // 1. Blue-Violet Digital Energy Core Sphere (Custom GLSL Shader)
    const coreGeo = new THREE.SphereGeometry(1.3, isMobile ? 36 : 64, isMobile ? 36 : 64);
    const coreMat = new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0.08 },
        uBurst: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        uniform float uTime;
        uniform float uBurst;

        void main() {
          vLocalPos = position;
          float ripple = sin(position.x * 5.2 + uTime * 3.8) * cos(position.y * 5.0 - uTime * 3.2) * sin(position.z * 4.8 + uTime * 2.5);
          vec3 displaced = position + normal * ripple * (0.035 + uBurst * 0.12);
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uBurst;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }

        void main() {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(0.0, dot(viewDir, vNormal)), 2.2);

          float n1 = noise(vLocalPos * 2.7 + vec3(uTime * 1.0, -uTime * 0.85, uTime * 0.65));
          float n2 = noise(vLocalPos * 5.8 - vec3(uTime * 1.4, uTime * 1.15, 0.0));
          float energy = smoothstep(0.24, 0.86, n1 * 0.62 + n2 * 0.38);

          vec3 electricViolet = vec3(0.545, 0.361, 0.965); // #8B5CF6
          vec3 icyBlue = vec3(0.376, 0.647, 0.980);        // #60A5FA
          vec3 neonCyan = vec3(0.0, 0.898, 1.0);           // #00E5FF
          vec3 softWhite = vec3(0.94, 0.97, 1.0);

          vec3 col = mix(electricViolet * 0.42, electricViolet, energy);
          col = mix(col, icyBlue, pow(energy, 1.55) * 0.9);
          col += neonCyan * fresnel * 1.15;
          col += softWhite * pow(energy, 3.8) * (0.35 + uBurst * 0.85);
          col += softWhite * pow(fresnel, 4.4) * 0.55;

          gl_FragColor = vec4(col * uIntensity, uIntensity * 0.88);
        }
      `,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // 2. Glowing Light Rays Plane Shader (Violet, Icy Blue & Cyan)
    const raysGeo = new THREE.PlaneGeometry(14, 14);
    const raysMat = new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uRayStrength: { value: 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uRayStrength;

        void main() {
          vec2 centered = (vUv - 0.5) * 2.0;
          float dist = length(centered);
          float angle = atan(centered.y, centered.x);

          float ray1 = pow(max(0.0, sin(angle * 10.0 + uTime * 1.25)), 4.5);
          float ray2 = pow(max(0.0, cos(angle * 16.0 - uTime * 1.6)), 6.0);
          float rays = (ray1 * 0.6 + ray2 * 0.52) * smoothstep(1.0, 0.08, dist);
          float coreGlow = exp(-dist * 3.2) * 0.85;

          vec3 violet = vec3(0.545, 0.361, 0.965);
          vec3 icyBlue = vec3(0.376, 0.647, 0.980);
          vec3 cyan = vec3(0.0, 0.898, 1.0);

          vec3 col = mix(violet, icyBlue, coreGlow + ray1 * 0.45);
          col += cyan * ray2 * 0.55 * smoothstep(0.92, 0.15, dist);
          col += vec3(0.95, 0.98, 1.0) * exp(-dist * 5.2) * 0.45;

          float alpha = (rays * 0.5 + coreGlow * 0.72) * uRayStrength;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const raysMesh = new THREE.Mesh(raysGeo, raysMat);
    raysMesh.position.z = -0.8;
    scene.add(raysMesh);

    // 3. Expanding Dual Energy Shockwave Rings (Cyan + Violet)
    const waveGeo1 = new THREE.RingGeometry(0.86, 1.02, 96);
    const waveMat1 = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const waveRing1 = new THREE.Mesh(waveGeo1, waveMat1);
    scene.add(waveRing1);

    const waveGeo2 = new THREE.RingGeometry(0.8, 0.92, 96);
    const waveMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const waveRing2 = new THREE.Mesh(waveGeo2, waveMat2);
    scene.add(waveRing2);

    // 4. Orbital Icy-Blue Filament Ring
    const orbitGeo = new THREE.TorusGeometry(2.85, 0.011, 16, 128);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI * 0.36;
    orbitRing.rotation.y = Math.PI * 0.12;
    scene.add(orbitRing);

    // 5. Primary Circular Particles (Violet, Cyan, Icy Blue & Soft White)
    const particleCount = isMobile ? 900 : 1750;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const startPositions = new Float32Array(particleCount * 3);
    const burstVectors = new Float32Array(particleCount * 3);
    const orbitRadii = new Float32Array(particleCount);
    const orbitAngles = new Float32Array(particleCount);
    const orbitTilt = new Float32Array(particleCount);
    const orbitSpeeds = new Float32Array(particleCount);

    // 6. Subtle Ambient Sparks
    const sparkCount = isMobile ? 120 : 240;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkVelocities = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);

    const cViolet = new THREE.Color('#8B5CF6');
    const cCyan = new THREE.Color('#00E5FF');
    const cIce = new THREE.Color('#60A5FA');
    const cWhite = new THREE.Color('#F0F9FF');
    const tempCol = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      // Spiral circular starting field
      const rStart = 2.4 + Math.random() * 6.2;
      const thetaStart = Math.random() * Math.PI * 2;
      startPositions[i * 3] = Math.cos(thetaStart) * rStart;
      startPositions[i * 3 + 1] = Math.sin(thetaStart) * rStart * 0.88;
      startPositions[i * 3 + 2] = (Math.random() - 0.5) * 2.0;

      positions[i * 3] = startPositions[i * 3];
      positions[i * 3 + 1] = startPositions[i * 3 + 1];
      positions[i * 3 + 2] = startPositions[i * 3 + 2];

      const burstAngle = thetaStart + (Math.random() - 0.5) * 0.45;
      const burstR = 1.9 + Math.pow(Math.random(), 0.72) * 5.8;
      burstVectors[i * 3] = Math.cos(burstAngle) * burstR;
      burstVectors[i * 3 + 1] = Math.sin(burstAngle) * burstR;
      burstVectors[i * 3 + 2] = (Math.random() - 0.5) * 2.2;

      orbitRadii[i] = 2.15 + Math.random() * 2.55;
      orbitAngles[i] = burstAngle;
      orbitTilt[i] = (Math.random() - 0.5) * 0.5;
      orbitSpeeds[i] = 0.45 + Math.random() * 0.85;

      const pick = Math.random();
      if (pick < 0.38) tempCol.copy(cViolet);
      else if (pick < 0.72) tempCol.copy(cCyan);
      else if (pick < 0.9) tempCol.copy(cIce);
      else tempCol.copy(cWhite);

      colors[i * 3] = tempCol.r;
      colors[i * 3 + 1] = tempCol.g;
      colors[i * 3 + 2] = tempCol.b;
    }

    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.25 + Math.random() * 0.5;
      sparkPositions[i * 3] = Math.cos(a) * r;
      sparkPositions[i * 3 + 1] = Math.sin(a) * r;
      sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.4;

      const speed = 1.2 + Math.random() * 2.8;
      sparkVelocities[i * 3] = Math.cos(a) * speed;
      sparkVelocities[i * 3 + 1] = Math.sin(a) * speed;
      sparkVelocities[i * 3 + 2] = (Math.random() - 0.5) * 1.4;

      const c = i % 3 === 0 ? cWhite : i % 2 === 0 ? cCyan : cViolet;
      sparkColors[i * 3] = c.r;
      sparkColors[i * 3 + 1] = c.g;
      sparkColors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: isMobile ? 0.07 : 0.056,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

    const sMat = new THREE.PointsMaterial({
      size: isMobile ? 0.048 : 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const sparks = new THREE.Points(sGeo, sMat);
    scene.add(sparks);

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
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 70);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 70);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      const gatherProgress = THREE.MathUtils.clamp(t / 0.95, 0, 1);
      const burstProgress = THREE.MathUtils.clamp((t - 0.95) / 1.05, 0, 1);
      const orbitProgress = THREE.MathUtils.clamp((t - 2.0) / 1.0, 0, 1);
      const fadeProgress = THREE.MathUtils.clamp((t - 4.15) / 0.85, 0, 1);

      const coreScale =
        t < 0.95
          ? THREE.MathUtils.lerp(0.16, 0.44, gatherProgress)
          : t < 2.0
          ? THREE.MathUtils.lerp(0.44, 1.32, Math.sin(burstProgress * Math.PI * 0.75))
          : THREE.MathUtils.lerp(1.32, 0.76, orbitProgress);

      coreMesh.scale.setScalar(coreScale);
      coreMesh.rotation.y = t * 0.55;
      coreMat.uniforms.uTime.value = t;
      coreMat.uniforms.uBurst.value = t >= 0.95 && t < 2.3 ? Math.sin(burstProgress * Math.PI) : 0;
      coreMat.uniforms.uIntensity.value =
        (t < 0.95
          ? THREE.MathUtils.lerp(0.14, 0.72, gatherProgress)
          : t < 2.2
          ? THREE.MathUtils.lerp(
              0.72,
              1.25,
              Math.sin(Math.min(burstProgress * 1.15, 1) * Math.PI * 0.5)
            )
          : THREE.MathUtils.lerp(0.95, 0.24, orbitProgress)) *
        (1 - fadeProgress);

      raysMat.uniforms.uTime.value = t;
      const rayCurve =
        t < 0.95
          ? gatherProgress * 0.2
          : t < 2.5
          ? THREE.MathUtils.lerp(
              0.2,
              0.92,
              Math.sin(THREE.MathUtils.clamp((t - 0.95) / 1.2, 0, 1) * Math.PI * 0.6)
            )
          : THREE.MathUtils.lerp(0.65, 0.16, THREE.MathUtils.clamp((t - 2.5) / 1.5, 0, 1));
      raysMat.uniforms.uRayStrength.value = rayCurve * (1 - fadeProgress);

      // Dual expanding energy waves (Cyan leading + Violet trailing)
      if (t >= 0.95 && t <= 2.45) {
        const w1 = (t - 0.95) / 1.5;
        waveRing1.scale.setScalar(0.5 + w1 * 7.6);
        waveMat1.opacity = Math.sin(w1 * Math.PI) * 0.65;

        const w2 = THREE.MathUtils.clamp((t - 1.1) / 1.35, 0, 1);
        waveRing2.scale.setScalar(0.45 + w2 * 6.4);
        waveMat2.opacity = w2 > 0 ? Math.sin(w2 * Math.PI) * 0.55 : 0;
      } else {
        waveMat1.opacity = 0;
        waveMat2.opacity = 0;
      }

      orbitRing.rotation.z = t * 0.35;
      orbitRing.scale.setScalar(THREE.MathUtils.lerp(0.85, 1.35, orbitProgress));
      orbitMat.opacity = orbitProgress * 0.34 * (1 - fadeProgress);

      // Circular motion + burst + orbit particles
      const posAttr = pGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const gatherEase = 1 - Math.pow(1 - gatherProgress, 2.2);
      const burstEase = 1 - Math.pow(1 - burstProgress, 3);
      const orbitEase = THREE.MathUtils.smoothstep(orbitProgress, 0, 1);

      for (let i = 0; i < particleCount; i++) {
        // Gentle circular vortex swirl while gathering inward (0-1s)
        const swirlAngle = t * 0.85;
        const cosA = Math.cos(swirlAngle);
        const sinA = Math.sin(swirlAngle);
        const rx = startPositions[i * 3] * cosA - startPositions[i * 3 + 1] * sinA;
        const ry = startPositions[i * 3] * sinA + startPositions[i * 3 + 1] * cosA;

        const sx = rx * (1 - gatherEase * 0.86);
        const sy = ry * (1 - gatherEase * 0.86);
        const sz = startPositions[i * 3 + 2] * (1 - gatherEase * 0.86);

        const bx = THREE.MathUtils.lerp(sx, burstVectors[i * 3], burstEase);
        const by = THREE.MathUtils.lerp(sy, burstVectors[i * 3 + 1], burstEase);
        const bz = THREE.MathUtils.lerp(sz, burstVectors[i * 3 + 2], burstEase);

        const a = orbitAngles[i] + t * orbitSpeeds[i];
        const ox = Math.cos(a) * orbitRadii[i];
        const oy = Math.sin(a) * orbitRadii[i] * 0.86;
        const oz = Math.sin(a * 2.0) * orbitTilt[i] * 2.4;

        const drift = 1 + fadeProgress * 0.6;

        arr[i * 3] = THREE.MathUtils.lerp(bx, ox, orbitEase) * drift;
        arr[i * 3 + 1] = THREE.MathUtils.lerp(by, oy, orbitEase) * drift;
        arr[i * 3 + 2] = THREE.MathUtils.lerp(bz, oz, orbitEase);
      }
      posAttr.needsUpdate = true;

      pMat.opacity =
        t < 0.4
          ? THREE.MathUtils.clamp(t / 0.4, 0, 1) * 0.85
          : 0.92 * (1 - fadeProgress);

      // Subtle radiating electric sparks during & after burst
      if (t >= 0.95) {
        const sElapsed = t - 0.95;
        const sparkPosAttr = sGeo.attributes.position as THREE.BufferAttribute;
        const sArr = sparkPosAttr.array as Float32Array;
        for (let i = 0; i < sparkCount; i++) {
          sArr[i * 3] = sparkVelocities[i * 3] * sElapsed;
          sArr[i * 3 + 1] = sparkVelocities[i * 3 + 1] * sElapsed;
          sArr[i * 3 + 2] = sparkVelocities[i * 3 + 2] * sElapsed;
        }
        sparkPosAttr.needsUpdate = true;
        sMat.opacity = Math.max(0, 1 - sElapsed / 2.6) * 0.85 * (1 - fadeProgress);
      }

      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        (isMobile ? 10.5 : 8.5) - orbitProgress * 0.55,
        2.5,
        delta
      );

      renderer.render(scene, camera);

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
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      raysGeo.dispose();
      raysMat.dispose();
      waveGeo1.dispose();
      waveMat1.dispose();
      waveGeo2.dispose();
      waveMat2.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      sGeo.dispose();
      sMat.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const showJG = phase === 'burst' || phase === 'orbit' || phase === 'sweep' || phase === 'fadeout';
  const showName = phase === 'orbit' || phase === 'sweep' || phase === 'fadeout';
  const showRole = phase === 'sweep' || phase === 'fadeout';
  const isFadingOut = phase === 'fadeout';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden select-none pointer-events-none"
      aria-label="Opening Intro Animation"
    >
      {/* WebGL Stage */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* CSS Fallback & Electric Violet / Cyan Atmospheric Depth */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-700 ${
          webglFallback ? 'opacity-100' : 'opacity-45'
        }`}
        style={{
          background:
            phase === 'gather'
              ? 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.14) 0%, rgba(0, 0, 0, 0.96) 56%)'
              : 'radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.18) 0%, rgba(139, 92, 246, 0.2) 28%, rgba(96, 165, 250, 0.08) 52%, rgba(0, 0, 0, 0.96) 82%)',
        }}
      />

      {/* CSS Energy Wave Fallback if WebGL unavailable */}
      {webglFallback && (phase === 'burst' || phase === 'orbit') && (
        <div
          aria-hidden="true"
          className="absolute w-64 h-64 rounded-full border-2 border-[#00E5FF]/60 shadow-[0_0_40px_rgba(139,92,246,0.5)] animate-energy-wave"
        />
      )}

      {/* Center Typography Choreography */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* 1-2s: JG Initials in Bright Icy-Blue Light */}
        <motion.div
          initial={{ opacity: 0, scale: 0.45 }}
          animate={{
            opacity: showJG ? (showName ? 0.36 : 1) : 0,
            scale: showJG ? (showName ? 0.8 : 1.05) : 0.45,
            y: showName ? -22 : 0,
          }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 flex items-center justify-center"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#60A5FA]/60 bg-black/50 shadow-[0_0_48px_rgba(96,165,250,0.55),0_0_24px_rgba(0,229,255,0.35)] flex items-center justify-center">
            <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-widest text-[#E0F2FE] drop-shadow-[0_0_16px_rgba(96,165,250,0.95)]">
              {PROFILE.initials}
            </span>
          </div>
        </motion.div>

        {/* 2-3s: JEEVAN GOWDA in Violet & Cyan Glowing Typography + Light Sweep */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{
            opacity: showName ? 1 : 0,
            scale: showName ? 1 : 0.94,
            y: showName ? 0 : 14,
          }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden py-2 px-4"
        >
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight bg-gradient-to-r from-[#E0F2FE] via-[#00E5FF] to-[#A78BFA] bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(139,92,246,0.55)]">
            {PROFILE.name.toUpperCase()}
          </h1>

          {/* Soft White / Cyan Light Sweep Across Name (3-5s) */}
          {showRole && (
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
          )}
        </motion.div>

        {/* 3-5s: Role Subtitles */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: showRole ? 1 : 0,
            y: showRole ? 0 : 12,
          }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 flex flex-col items-center gap-1.5"
        >
          <p className="font-mono text-xs sm:text-sm md:text-base tracking-[0.26em] text-[#00E5FF] font-semibold uppercase">
            FULL-STACK DEVELOPER
          </p>
          <p className="font-mono text-xs sm:text-sm tracking-[0.26em] text-[#A78BFA] uppercase">
            AI &amp; ML ENTHUSIAST
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
