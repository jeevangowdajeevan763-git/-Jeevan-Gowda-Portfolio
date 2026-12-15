import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Compass, Pause, Play, RotateCcw } from 'lucide-react';
import { UNIVERSE_TECHS, type UniverseTechItem } from '../data/portfolioData';
import { playClickSound, playHoverTick } from '../utils/soundEffects';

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

function createTechLabelTexture(label: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Outer rounded obsidian plate
    ctx.fillStyle = 'rgba(10, 12, 20, 0.92)';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(14, 18, 484, 124, 28);
    ctx.fill();
    ctx.stroke();

    // Subtle accent bar on left
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.roundRect(34, 46, 12, 68, 6);
    ctx.fill();

    // Crisp typography centered in plate beside accent bar
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 42px "Outfit", "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 272, 82);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCoreEmblemTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);

    const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 230);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0.25)');
    grad.addColorStop(0.55, 'rgba(139, 92, 246, 0.16)');
    grad.addColorStop(1, 'rgba(5, 5, 7, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(96, 165, 250, 0.72)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(256, 256, 186, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#E0F2FE';
    ctx.shadowColor = '#00E5FF';
    ctx.shadowBlur = 24;
    ctx.font = '800 176px "Outfit", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JG', 256, 266);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const _camTargetVec = new THREE.Vector3();

export function DeveloperUniverse3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedTech, setSelectedTech] = useState<UniverseTechItem>(UNIVERSE_TECHS[0]);
  const [paused, setPaused] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  const selectedIdRef = useRef<string>(UNIVERSE_TECHS[0].id);
  const pausedRef = useRef<boolean>(false);
  const resetSignalRef = useRef<number>(0);

  useEffect(() => {
    selectedIdRef.current = selectedTech.id;
  }, [selectedTech]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = mountRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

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
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.setClearColor(0x04050a, 1);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04050a);
    scene.fog = new THREE.FogExp2(0x04050a, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      80
    );
    camera.position.set(0, 2.2, isMobile ? 11.4 : 9.4);

    // 3-Point Studio Lighting with Warm/Cool contrast
    const hemiLight = new THREE.HemisphereLight(0x60a5fa, 0x1e1b4b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.8);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 4.5, 22);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const cyanGlowLight = new THREE.PointLight(0x00e5ff, 3.8, 16);
    cyanGlowLight.position.set(0, 0, 2.2);
    scene.add(cyanGlowLight);

    // Central Composite JG Core Assembly (Multi-part Group)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreCrystalGeo = new THREE.IcosahedronGeometry(0.92, 1);
    const coreCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1b4b,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.45,
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 1.0,
      wireframe: true,
    });
    const coreCrystal = new THREE.Mesh(coreCrystalGeo, coreCrystalMat);
    coreGroup.add(coreCrystal);

    const innerSphereGeo = new THREE.SphereGeometry(0.58, 28, 28);
    const innerSphereMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.28,
      metalness: 0.9,
      roughness: 0.18,
    });
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerSphereMat);
    coreGroup.add(innerSphere);

    const ringMatCyan = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
    });
    const ringMatViolet = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.4,
      metalness: 0.85,
      roughness: 0.22,
    });
    const ringMatIce = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x60a5fa,
      emissiveIntensity: 0.3,
      metalness: 0.8,
      roughness: 0.25,
    });

    const ringGeo1 = new THREE.TorusGeometry(1.45, 0.022, 14, 96);
    const ring1 = new THREE.Mesh(ringGeo1, ringMatCyan);
    ring1.rotation.x = Math.PI * 0.34;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.78, 0.018, 14, 96);
    const ring2 = new THREE.Mesh(ringGeo2, ringMatViolet);
    ring2.rotation.y = Math.PI * 0.42;
    ring2.rotation.x = Math.PI * 0.18;
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.12, 0.014, 14, 96);
    const ring3 = new THREE.Mesh(ringGeo3, ringMatIce);
    ring3.rotation.x = -Math.PI * 0.28;
    ring3.rotation.y = -Math.PI * 0.2;
    coreGroup.add(ring3);

    const emblemTexture = createCoreEmblemTexture();
    const emblemMat = new THREE.SpriteMaterial({
      map: emblemTexture,
      transparent: true,
      depthWrite: false,
    });
    const emblemSprite = new THREE.Sprite(emblemMat);
    emblemSprite.scale.set(2.05, 2.05, 1);
    coreGroup.add(emblemSprite);

    // Subtle Starfield Dust Around the Universe
    const starCount = isMobile ? 220 : 480;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const cV = new THREE.Color('#8B5CF6');
    const cC = new THREE.Color('#00E5FF');
    const cI = new THREE.Color('#60A5FA');
    for (let i = 0; i < starCount; i++) {
      const r = 4.2 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) * 0.7;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = i % 3 === 0 ? cC : i % 2 === 0 ? cV : cI;
      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Orbiting Technology Elements (10 technologies)
    interface NodeRecord {
      tech: UniverseTechItem;
      group: THREE.Group;
      beacon: THREE.Mesh;
      proxy: THREE.Mesh;
      sprite: THREE.Sprite;
      baseAngle: number;
      radius: number;
      yAmplitude: number;
      yPhase: number;
      speed: number;
      textures: THREE.Texture[];
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
    }

    const nodeRecords: NodeRecord[] = [];
    const clickableProxies: THREE.Object3D[] = [];
    const beaconGeo = new THREE.OctahedronGeometry(0.18, 0);
    const proxyGeo = new THREE.SphereGeometry(0.68, 12, 12);
    const proxyMat = new THREE.MeshBasicMaterial({ visible: false });

    UNIVERSE_TECHS.forEach((tech, idx) => {
      const group = new THREE.Group();
      const baseAngle = (idx / UNIVERSE_TECHS.length) * Math.PI * 2;
      const radius = idx % 2 === 0 ? 3.55 : 4.35;
      const yAmplitude = 0.55 + (idx % 3) * 0.25;
      const yPhase = idx * 0.85;
      const speed = 0.14 + (idx % 3) * 0.025;

      const beaconMat = new THREE.MeshStandardMaterial({
        color: tech.color,
        emissive: tech.color,
        emissiveIntensity: 0.65,
        metalness: 0.8,
        roughness: 0.2,
      });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.y = -0.34;
      group.add(beacon);

      const labelTex = createTechLabelTexture(tech.name, tech.color);
      const spriteMat = new THREE.SpriteMaterial({
        map: labelTex,
        transparent: true,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(1.62, 0.5, 1);
      sprite.position.y = 0.18;
      group.add(sprite);

      const proxy = new THREE.Mesh(proxyGeo, proxyMat);
      proxy.layers.set(1);
      proxy.userData.techId = tech.id;
      group.add(proxy);

      clickableProxies.push(proxy);
      scene.add(group);

      nodeRecords.push({
        tech,
        group,
        beacon,
        proxy,
        sprite,
        baseAngle,
        radius,
        yAmplitude,
        yPhase,
        speed,
        textures: [labelTex],
        geometries: [],
        materials: [beaconMat, spriteMat],
      });
    });

    // Dynamic Filament Lines from Core to Each Tech Node
    const linePositions = new Float32Array(UNIVERSE_TECHS.length * 6);
    const lineColors = new Float32Array(UNIVERSE_TECHS.length * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
    });
    const filaments = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(filaments);

    // OrbitControls (zoom disabled so wheel scrolling never gets trapped)
    const controls = new OrbitControls(camera, canvas);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.rotateSpeed = 0.7;

    // Raycaster for Interactive Node Hover & Click
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let hoveredTechId: string | null = null;
    let lastRaycastTime = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycastTime < 45) return;
      lastRaycastTime = now;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableProxies, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.techId as string) : null;
      if (hitId !== hoveredTechId) {
        hoveredTechId = hitId;
        canvas.style.cursor = hitId ? 'pointer' : 'grab';
        if (hitId) playHoverTick();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (dx * dx + dy * dy > 36) return; // Ignore drags
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.techId as string;
        const found = UNIVERSE_TECHS.find((t) => t.id === hitId);
        if (found) {
          setSelectedTech(found);
          playClickSound();
        }
      }
    };

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    canvas.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause rendering when scrolled offscreen for smooth overall page performance
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    let frameId = 0;
    let disposed = false;
    let simTime = 0;
    let lastResetSeen = resetSignalRef.current;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 85);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);

      if (resetSignalRef.current !== lastResetSeen) {
        lastResetSeen = resetSignalRef.current;
        _camTargetVec.set(0, 0, 0);
        controls.target.set(0, 0, 0);
        camera.position.set(0, 2.2, isMobile ? 11.4 : 9.4);
      }

      if (isVisible && !document.hidden) {
        if (!pausedRef.current && !reducedMotion) {
          simTime += delta;
        }

        coreCrystal.rotation.y = simTime * 0.42;
        coreCrystal.rotation.x = Math.sin(simTime * 0.3) * 0.25;
        ring1.rotation.z = simTime * 0.55;
        ring2.rotation.z = -simTime * 0.38;
        ring3.rotation.y = simTime * 0.32;
        stars.rotation.y = simTime * 0.03;

        const posAttr = lineGeo.attributes.position as THREE.BufferAttribute;
        const colAttr = lineGeo.attributes.color as THREE.BufferAttribute;
        const pArr = posAttr.array as Float32Array;
        const cArr = colAttr.array as Float32Array;

        const activeId = selectedIdRef.current;

        nodeRecords.forEach((rec, i) => {
          const angle = rec.baseAngle + simTime * rec.speed;
          const x = Math.cos(angle) * rec.radius;
          const z = Math.sin(angle) * rec.radius * 0.86;
          const y = Math.sin(simTime * 0.9 + rec.yPhase) * rec.yAmplitude;

          rec.group.position.set(x, y, z);
          rec.beacon.rotation.y = simTime * 1.4 + i;
          rec.beacon.rotation.x = simTime * 0.8;

          const isSelected = rec.tech.id === activeId;
          const isHovered = rec.tech.id === hoveredTechId;
          const targetScale = isSelected ? 1.24 : isHovered ? 1.15 : 1.0;

          const curScale = rec.group.scale.x;
          const nextScale = THREE.MathUtils.damp(curScale, targetScale, 8, delta);
          rec.group.scale.setScalar(nextScale);

          // Update connecting filament back to core
          const offset = i * 6;
          pArr[offset] = 0;
          pArr[offset + 1] = 0;
          pArr[offset + 2] = 0;
          pArr[offset + 3] = x;
          pArr[offset + 4] = y;
          pArr[offset + 5] = z;

          const intensity = isSelected || isHovered ? 1.0 : 0.32;
          const r = isSelected ? 0.0 : 0.545;
          const g = isSelected ? 0.898 : 0.361;
          const b = isSelected ? 1.0 : 0.965;
          cArr[offset] = r * intensity;
          cArr[offset + 1] = g * intensity;
          cArr[offset + 2] = b * intensity;
          cArr[offset + 3] = r * intensity;
          cArr[offset + 4] = g * intensity;
          cArr[offset + 5] = b * intensity;
        });

        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;

        controls.update();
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
      controls.dispose();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      coreCrystalGeo.dispose();
      coreCrystalMat.dispose();
      innerSphereGeo.dispose();
      innerSphereMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      ringMatCyan.dispose();
      ringMatViolet.dispose();
      ringMatIce.dispose();
      emblemTexture.dispose();
      emblemMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      beaconGeo.dispose();
      proxyGeo.dispose();
      proxyMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      envTarget.dispose();

      nodeRecords.forEach((rec) => {
        rec.textures.forEach((t) => t.dispose());
        rec.geometries.forEach((g) => g.dispose());
        rec.materials.forEach((m) => m.dispose());
      });

      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const handleResetView = () => {
    resetSignalRef.current += 1;
    setPaused(false);
    playClickSound();
  };

  return (
    <section
      ref={sectionRef}
      id="universe"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 border-t border-white/6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
              Interactive 3D Environment
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Developer Universe
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Drag to orbit around the central JG core or click any floating technology node to inspect how it powers Jeevan&apos;s projects.
          </p>
        </motion.div>

        {/* 3D Viewport Container */}
        <div className="relative rounded-2xl border border-white/12 bg-[#04050A] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
          {/* WebGL Canvas Mount */}
          <div
            ref={mountRef}
            className="w-full h-[460px] sm:h-[540px] relative select-none"
            aria-label="Interactive 3D Developer Universe featuring JG centerpiece and floating technologies"
          />

          {/* Graceful Non-WebGL Fallback */}
          {webglFallback && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.18),rgba(5,5,7,0.98)_70%)]">
              <div className="w-20 h-20 rounded-full border border-[#00E5FF]/55 bg-[#090A11] flex items-center justify-center shadow-[0_0_40px_rgba(0,229,255,0.28)] mb-6">
                <span className="font-display text-2xl font-extrabold tracking-widest text-[#E0F2FE]">
                  JG
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl">
                {UNIVERSE_TECHS.map((tech) => {
                  const active = selectedTech.id === tech.id;
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => {
                        setSelectedTech(tech);
                        playClickSound();
                      }}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#121626] border-[#00E5FF] text-white'
                          : 'bg-[#0B0C12] border-white/12 text-zinc-300 hover:text-white'
                      }`}
                    >
                      {tech.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Top-Left Selected Technology Readout (Non-obstructive, no backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto sm:max-w-md z-20">
            <div className="pointer-events-auto rounded-xl bg-[#090A0F]/92 border border-white/12 px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-display font-bold text-white text-sm">
                  {selectedTech.name}
                </span>
                <span className="text-[#00E5FF] font-mono">{selectedTech.category}</span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-300 leading-relaxed">
                {selectedTech.summary}
              </p>
              <p className="mt-1.5 text-[11px] text-zinc-400">
                Applied in:{' '}
                <span className="text-zinc-200">
                  {selectedTech.relatedProjects.join(' · ')}
                </span>
              </p>
            </div>
          </div>

          {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion, solid rgba surface) */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-4xl flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                setDockCollapsed((v) => !v);
                playClickSound();
              }}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#090A0F]/94 border border-b-0 border-white/12 text-[11px] text-zinc-300 hover:text-white transition-colors"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
                  <span>Show Orbit Controls</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
                  <span>Hide Controls</span>
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="pointer-events-auto w-full rounded-xl bg-[#090A0F]/94 border border-white/12 p-2.5 flex flex-wrap items-center justify-between gap-2 shadow-[0_16px_40px_rgba(0,0,0,0.75)]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {UNIVERSE_TECHS.map((tech) => {
                    const active = selectedTech.id === tech.id;
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => {
                          setSelectedTech(tech);
                          playClickSound();
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                            : 'bg-[#12141E] text-zinc-300 hover:text-white border border-white/8'
                        }`}
                      >
                        {tech.name}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setPaused((p) => !p);
                      playClickSound();
                    }}
                    aria-label={paused ? 'Resume orbital animation' : 'Pause orbital animation'}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#12141E] border border-white/10 text-[11px] text-zinc-200 hover:border-[#00E5FF]/50 transition-colors whitespace-nowrap shrink-0"
                  >
                    {paused ? (
                      <>
                        <Play className="w-3 h-3 text-[#00E5FF]" aria-hidden="true" />
                        <span>Resume</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-3 h-3 text-[#8B5CF6]" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetView}
                    aria-label="Reset 3D camera view"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#12141E] border border-white/10 text-[11px] text-zinc-200 hover:border-[#00E5FF]/50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3 h-3 text-[#60A5FA]" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <span className="hidden sm:inline-flex items-center gap-1 pl-1 text-[11px] text-zinc-500 whitespace-nowrap">
                    <Compass className="w-3 h-3" aria-hidden="true" />
                    <span>Drag to orbit</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
