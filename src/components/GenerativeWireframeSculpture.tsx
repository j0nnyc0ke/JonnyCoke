import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type SculptureFormMode = 'helix' | 'mobius' | 'sensory';

interface GenerativeWireframeSculptureProps {
  mode: SculptureFormMode;
  scrollProgress: number;
  reducedMotion?: boolean;
  className?: string;
}

const _vec3 = new THREE.Vector3();
const _tmpColor = new THREE.Color();
const _dummy = new THREE.Object3D();

const COLOR_VERMILION = new THREE.Color('#ff4d00');
const COLOR_AMBER_HIGHLIGHT = new THREE.Color('#ff8c42');
const COLOR_EMBER_DEEP = new THREE.Color('#cc3300');

export const GenerativeWireframeSculpture: React.FC<GenerativeWireframeSculptureProps> = ({
  mode,
  scrollProgress,
  reducedMotion = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SculptureFormMode>(mode);
  const scrollRef = useRef<number>(scrollProgress);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; impulse: number }>({
    x: 0,
    y: 0,
    active: false,
    impulse: 0,
  });
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  useEffect(() => {
    modeRef.current = mode;
    pointerRef.current.impulse = 1.0;
  }, [mode]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.06, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Primary Parametric Organic Wireframe Lattice
    const uSegs = 46;
    const vSegs = 28;
    const vertCount = (uSegs + 1) * (vSegs + 1);
    const positions = new Float32Array(vertCount * 3);
    const colors = new Float32Array(vertCount * 3);
    const uvCoords = new Float32Array(vertCount * 2);

    let pIdx = 0;
    let uvIdx = 0;
    for (let iv = 0; iv <= vSegs; iv++) {
      const v = iv / vSegs;
      for (let iu = 0; iu <= uSegs; iu++) {
        const u = iu / uSegs;
        uvCoords[uvIdx++] = u;
        uvCoords[uvIdx++] = v;
        positions[pIdx++] = 0;
        positions[pIdx++] = 0;
        positions[pIdx++] = 0;
      }
    }

    const lineIndices: number[] = [];
    const stride = uSegs + 1;
    for (let iv = 0; iv <= vSegs; iv++) {
      for (let iu = 0; iu < uSegs; iu++) {
        const a = iv * stride + iu;
        lineIndices.push(a, a + 1);
      }
    }
    for (let iv = 0; iv < vSegs; iv++) {
      for (let iu = 0; iu <= uSegs; iu++) {
        const a = iv * stride + iu;
        lineIndices.push(a, (iv + 1) * stride + iu);
      }
    }

    const latticeGeom = new THREE.BufferGeometry();
    latticeGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    latticeGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    latticeGeom.setIndex(lineIndices);

    const latticeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
    });
    const latticeLines = new THREE.LineSegments(latticeGeom, latticeMat);
    rootGroup.add(latticeLines);

    // 2. Secondary Fibonacci Harmonic Octahedral Cage
    const outerPoly = new THREE.OctahedronGeometry(1.98, 2);
    const outerWireGeom = new THREE.WireframeGeometry(outerPoly);
    outerPoly.dispose();
    const outerBasePos = Float32Array.from(
      (outerWireGeom.attributes.position as THREE.BufferAttribute).array
    );
    const outerWireMat = new THREE.LineBasicMaterial({
      color: 0xff6b2b,
      transparent: true,
      opacity: 0.2,
    });
    const outerWire = new THREE.LineSegments(outerWireGeom, outerWireMat);
    rootGroup.add(outerWire);

    // 3. Precision Golden-Ratio Orbital Rings
    const ringGeom1 = new THREE.TorusGeometry(2.36, 0.0045, 6, 108);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xff4d00,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh1 = new THREE.Mesh(ringGeom1, ringMat1);
    ringMesh1.rotation.set(Math.PI * 0.34, 0.28, 0.14);
    rootGroup.add(ringMesh1);

    const ringGeom2 = new THREE.TorusGeometry(2.68, 0.003, 6, 108);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x0a0a0b,
      transparent: true,
      opacity: 0.13,
    });
    const ringMesh2 = new THREE.Mesh(ringGeom2, ringMat2);
    ringMesh2.rotation.set(-Math.PI * 0.26, -0.42, 0.08);
    rootGroup.add(ringMesh2);

    // 4. Instanced Structural Junction Nodes
    const nodeIndices: number[] = [];
    for (let iv = 2; iv < vSegs - 1; iv += 3) {
      for (let iu = 0; iu < uSegs; iu += 6) {
        nodeIndices.push(iv * stride + iu);
      }
    }
    const nodeGeom = new THREE.OctahedronGeometry(0.024, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xff4d00,
      transparent: true,
      opacity: 0.9,
    });
    const nodeInstances = new THREE.InstancedMesh(nodeGeom, nodeMat, nodeIndices.length);
    nodeInstances.frustumCulled = false;
    rootGroup.add(nodeInstances);

    const updateSize = () => {
      if (!container) return;
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerRef.current.active = true;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };

    const onContextRestored = () => {
      setWebglUnavailable(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    let smoothRx = 0.24;
    let smoothRy = -0.32;
    let smoothPosX = 0;
    let smoothPosY = 0;
    let smoothScale = 1;
    let wHelix = 1;
    let wMobius = 0;
    let wSensory = 0;

    function computeParametricVertex(
      u: number,
      v: number,
      time: number,
      mA: number,
      mB: number,
      mC: number,
      px: number,
      py: number,
      out: THREE.Vector3
    ) {
      const theta = u * Math.PI * 2;
      const phi = v * Math.PI;

      // Mode 1: Golden Helix Shell (Harmonic phyllotaxis undulation)
      const phiSpiral =
        Math.sin(theta * 3 - phi * 2 + time * 0.7) * 0.24 +
        Math.cos(phi * 5 + time * 0.45) * 0.16 +
        Math.sin(theta * 2 + time * 0.52) * 0.14;
      const rA = 1.48 + phiSpiral;
      const ax = rA * Math.sin(phi) * Math.cos(theta) * 1.06;
      const ay = rA * Math.cos(phi) * 0.92 + Math.cos(theta * 3 - time * 0.5) * 0.14;
      const az = rA * Math.sin(phi) * Math.sin(theta) * 1.06;

      // Mode 2: Asymmetric Möbius Ribbon Fold (Print-to-AR spatial continuum)
      const vSigned = (v - 0.5) * 2.15;
      const twistHalf = theta * 0.5 + time * 0.22;
      const foldRadius = 1.48 + vSigned * 0.58 * Math.cos(twistHalf) + 0.14 * Math.sin(theta * 3 + time * 0.7);
      const bx = foldRadius * Math.cos(theta);
      const by = vSigned * 0.68 * Math.sin(twistHalf) + 0.24 * Math.sin(theta * 2 - time * 0.6);
      const bz = foldRadius * Math.sin(theta);

      // Mode 3: Sensory Resonance Field (8-vector harmonic shell)
      const sensoryWave =
        1.58 +
        0.26 * Math.sin(theta * 4 + time * 0.8) * Math.sin(phi * 4 - time * 0.55) +
        0.1 * Math.cos((theta - phi) * 3 + time * 0.4);
      const cx = sensoryWave * Math.sin(phi) * Math.cos(theta);
      const cy = sensoryWave * Math.cos(phi) * 0.9;
      const cz = sensoryWave * Math.sin(phi) * Math.sin(theta);

      out.set(
        ax * mA + bx * mB + cx * mC,
        ay * mA + by * mB + cy * mC,
        az * mA + bz * mB + cz * mC
      );

      // Interactive pointer displacement wave
      const ripple = Math.sin(out.x * 2.1 + px * 2.4 - time) * Math.cos(out.y * 2.1 - py * 2.4);
      out.multiplyScalar(1 + ripple * 0.048);
    }

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(0.05, clock.getDelta());
      const elapsed = clock.getElapsedTime();

      const targetMode = modeRef.current;
      wHelix = THREE.MathUtils.damp(wHelix, targetMode === 'helix' ? 1 : 0, 4.5, delta);
      wMobius = THREE.MathUtils.damp(wMobius, targetMode === 'mobius' ? 1 : 0, 4.5, delta);
      wSensory = THREE.MathUtils.damp(wSensory, targetMode === 'sensory' ? 1 : 0, 4.5, delta);

      pointerRef.current.impulse = THREE.MathUtils.damp(pointerRef.current.impulse, 0, 3.2, delta);

      const posAttr = latticeGeom.attributes.position as THREE.BufferAttribute;
      const colAttr = latticeGeom.attributes.color as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const colArr = colAttr.array as Float32Array;

      const px = pointerRef.current.active ? pointerRef.current.x : Math.sin(elapsed * 0.35) * 0.35;
      const py = pointerRef.current.active ? pointerRef.current.y : Math.cos(elapsed * 0.28) * 0.25;

      let vPtr = 0;
      for (let i = 0; i < vertCount; i++) {
        const u = uvCoords[i * 2];
        const v = uvCoords[i * 2 + 1];
        computeParametricVertex(u, v, elapsed, wHelix, wMobius, wSensory, px, py, _vec3);
        posArr[vPtr] = _vec3.x;
        posArr[vPtr + 1] = _vec3.y;
        posArr[vPtr + 2] = _vec3.z;

        const blend = THREE.MathUtils.clamp((_vec3.y + 1.8) / 3.6, 0, 1);
        _tmpColor
          .copy(COLOR_EMBER_DEEP)
          .lerp(COLOR_VERMILION, blend * 0.78)
          .lerp(COLOR_AMBER_HIGHLIGHT, Math.max(0, _vec3.z * 0.3));
        colArr[vPtr] = _tmpColor.r;
        colArr[vPtr + 1] = _tmpColor.g;
        colArr[vPtr + 2] = _tmpColor.b;
        vPtr += 3;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      const outerAttr = outerWireGeom.attributes.position as THREE.BufferAttribute;
      const outerArr = outerAttr.array as Float32Array;
      for (let i = 0; i < outerArr.length; i += 3) {
        const bx = outerBasePos[i];
        const by = outerBasePos[i + 1];
        const bz = outerBasePos[i + 2];
        const breath = 1 + 0.055 * Math.sin(elapsed * 0.75 + bx * 1.3 + by * 1.2) + wSensory * 0.12;
        outerArr[i] = bx * breath;
        outerArr[i + 1] = by * breath;
        outerArr[i + 2] = bz * breath;
      }
      outerAttr.needsUpdate = true;

      for (let i = 0; i < nodeIndices.length; i++) {
        const vi = nodeIndices[i] * 3;
        _dummy.position.set(posArr[vi], posArr[vi + 1], posArr[vi + 2]);
        const pulseScale = 0.85 + 0.32 * Math.sin(elapsed * 2.1 + i * 0.65);
        _dummy.scale.setScalar(pulseScale);
        _dummy.updateMatrix();
        nodeInstances.setMatrixAt(i, _dummy.matrix);
      }
      nodeInstances.instanceMatrix.needsUpdate = true;

      const scroll = scrollRef.current;
      const targetRx = 0.24 + py * 0.34 + scroll * 0.6;
      const targetRy = -0.32 + elapsed * 0.17 + px * 0.45 + scroll * 1.4;
      const targetPosX = px * 0.18;
      const targetPosY = -py * 0.12 - scroll * 0.42;
      const targetScale = 1 + pointerRef.current.impulse * 0.05 - Math.min(0.18, scroll * 0.25);

      smoothRx = THREE.MathUtils.damp(smoothRx, targetRx, 4.0, delta);
      smoothRy = THREE.MathUtils.damp(smoothRy, targetRy, 4.0, delta);
      smoothPosX = THREE.MathUtils.damp(smoothPosX, targetPosX, 4.0, delta);
      smoothPosY = THREE.MathUtils.damp(smoothPosY, targetPosY, 4.0, delta);
      smoothScale = THREE.MathUtils.damp(smoothScale, targetScale, 5.0, delta);

      rootGroup.rotation.set(smoothRx, smoothRy, Math.sin(elapsed * 0.24) * 0.07);
      rootGroup.position.set(smoothPosX, smoothPosY, 0);
      rootGroup.scale.setScalar(smoothScale);

      outerWire.rotation.y = -elapsed * 0.08;
      ringMesh1.rotation.z += delta * 0.12;
      ringMesh2.rotation.z -= delta * 0.08;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      latticeGeom.dispose();
      latticeMat.dispose();
      outerWireGeom.dispose();
      outerWireMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  if (reducedMotion || webglUnavailable) {
    return (
      <div className={`w-full h-full flex items-center justify-center pointer-events-none ${className}`}>
        <svg viewBox="0 0 600 600" fill="none" className="w-full max-w-[540px] h-auto opacity-85">
          {Array.from({ length: 14 }).map((_, i) => {
            const rx = 210 - i * 11;
            const ry = 95 + Math.sin(i * 0.45) * 70;
            const rot = i * 13;
            return (
              <ellipse
                key={`lat-${i}`}
                cx="300"
                cy="300"
                rx={Math.max(40, rx)}
                ry={Math.max(40, ry)}
                transform={`rotate(${rot} 300 300)`}
                stroke={i % 3 === 0 ? '#ff4d00' : '#ff7a3d'}
                strokeOpacity={0.35 + (i % 4) * 0.14}
                strokeWidth="1.2"
              />
            );
          })}
          <circle cx="300" cy="300" r="248" stroke="#0a0a0b" strokeOpacity="0.12" strokeDasharray="4 8" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
};
