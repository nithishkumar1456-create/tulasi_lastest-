import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface TulasiLogo3DProps {
  /** Normalized horizontal pointer coordinate in [-1, 1] */
  pointerXRef?: React.RefObject<number>;
  /** Normalized vertical pointer coordinate in [-1, 1] */
  pointerYRef?: React.RefObject<number>;
  /** Increment to trigger a smooth 360° tactile shutter-kick spin */
  kickTrigger?: number;
  /** Whether the parent shutter button is hovered */
  hovered?: boolean;
  /** Path to the Tulasi Healthcare logo artwork */
  logoSrc?: string;
  className?: string;
}

const DEFAULT_LOGO_SRC = "./assets/aistudio/Tulas_Healthcare_Mental_Health_Logo_2a5f038f.png";

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl =
      (probe.getContext("webgl2") as WebGLRenderingContext | null) ||
      (probe.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererStr = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return false;
  }
}

function createMedallionFaceCanvas(): HTMLCanvasElement {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Porcelain white background with subtle radial depth
  const bg = ctx.createRadialGradient(size * 0.45, size * 0.4, size * 0.05, size * 0.5, size * 0.5, size * 0.52);
  bg.addColorStop(0, "#FFFFFF");
  bg.addColorStop(0.82, "#FAFBFD");
  bg.addColorStop(1, "#EEF2FA");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle royal-blue hairline ring framing the artwork
  ctx.strokeStyle = "rgba(22, 56, 150, 0.14)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.455, 0, Math.PI * 2);
  ctx.stroke();

  // Instant clean procedural fallback mark until logo image resolves
  ctx.fillStyle = "#163896";
  ctx.font = "700 72px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TULASI", size / 2, size * 0.46);
  ctx.fillStyle = "#DC2626";
  ctx.font = "600 42px Inter, system-ui, sans-serif";
  ctx.fillText("MENTAL HEALTH", size / 2, size * 0.56);

  return canvas;
}

function paintLogoOntoCanvas(canvas: HTMLCanvasElement, img: HTMLImageElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const size = canvas.width;

  ctx.clearRect(0, 0, size, size);

  // Bright porcelain base
  const bg = ctx.createRadialGradient(size * 0.46, size * 0.42, size * 0.08, size * 0.5, size * 0.5, size * 0.52);
  bg.addColorStop(0, "#FFFFFF");
  bg.addColorStop(0.86, "#FFFFFF");
  bg.addColorStop(1, "#F1F5FC");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Circular clip so logo artwork integrates seamlessly inside the beveled bezel
  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.468, 0, Math.PI * 2);
  ctx.clip();

  // Draw the user's Tulasi Healthcare logo centered with generous framing
  const padding = size * 0.1;
  const drawBox = size - padding * 2;
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  let drawW = drawBox;
  let drawH = drawBox;
  if (aspect > 1) {
    drawH = drawBox / aspect;
  } else {
    drawW = drawBox * aspect;
  }
  const dx = (size - drawW) / 2;
  const dy = (size - drawH) / 2 + size * 0.012;
  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();

  // Delicate inner recessed ring
  ctx.strokeStyle = "rgba(20, 45, 107, 0.14)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.462, 0, Math.PI * 2);
  ctx.stroke();
}

function createCuppedHandShape(mirror: 1 | -1): THREE.Shape {
  const s = new THREE.Shape();
  // Organic cupped palm/finger silhouette curving up along the outer lower edge of the medallion
  s.moveTo(mirror * 0.14, -1.26);
  s.bezierCurveTo(
    mirror * 0.62,
    -1.26,
    mirror * 1.18,
    -0.96,
    mirror * 1.36,
    -0.36
  );
  s.bezierCurveTo(
    mirror * 1.44,
    -0.08,
    mirror * 1.41,
    0.22,
    mirror * 1.29,
    0.34
  );
  s.bezierCurveTo(
    mirror * 1.21,
    0.4,
    mirror * 1.13,
    0.29,
    mirror * 1.14,
    0.09
  );
  s.bezierCurveTo(
    mirror * 1.15,
    -0.25,
    mirror * 0.98,
    -0.68,
    mirror * 0.62,
    -0.93
  );
  s.bezierCurveTo(
    mirror * 0.44,
    -1.05,
    mirror * 0.24,
    -1.09,
    mirror * 0.11,
    -1.09
  );
  s.bezierCurveTo(
    mirror * 0.05,
    -1.09,
    mirror * 0.05,
    -1.26,
    mirror * 0.14,
    -1.26
  );
  return s;
}

export function TulasiLogo3D({
  pointerXRef,
  pointerYRef,
  kickTrigger = 0,
  hovered = false,
  logoSrc = DEFAULT_LOGO_SRC,
  className = "",
}: TulasiLogo3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef<boolean>(hovered);
  const kickVelocityRef = useRef<number>(0);
  const spinTargetOffsetRef = useRef<number>(0);
  const lastKickTriggerRef = useRef<number>(kickTrigger);

  hoveredRef.current = hovered;

  useEffect(() => {
    if (kickTrigger !== lastKickTriggerRef.current) {
      lastKickTriggerRef.current = kickTrigger;
      // Add a full 360° celebratory shutter spin + tactile kick impulse
      spinTargetOffsetRef.current += Math.PI * 2;
      kickVelocityRef.current = 1.0;
    }
  }, [kickTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    canvasEl.style.pointerEvents = "none";
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();

    // Studio environment reflections via RoomEnvironment + PMREMGenerator
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.04, 5.15);

    // 3-Point Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xf3f7ff, 0x16337a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 1.9);
    keyLight.position.set(3.2, 4.2, 4.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8bb6ff, 1.45);
    rimLight.position.set(-4.0, -1.8, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xe4eeff, 0.65);
    fillLight.position.set(-2.6, 2.2, 3.2);
    scene.add(fillLight);

    // Track geometries/materials/textures for clean disposal
    const disposables: Array<{ dispose: () => void }> = [];

    // Build Composite 9-Part Sculptural 3D Tulasi Emblem Group
    const emblemPivot = new THREE.Group();
    scene.add(emblemPivot);

    const emblemGroup = new THREE.Group();
    emblemPivot.add(emblemGroup);

    // Materials with contrasting roughness & metallic finish
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const royalBlueBezelMat = new THREE.MeshPhysicalMaterial({
      color: 0x15368f,
      roughness: 0.24,
      metalness: 0.62,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const deepHandsMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e2a76,
      roughness: 0.34,
      metalness: 0.32,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
    });
    const chromeTrimMat = new THREE.MeshStandardMaterial({
      color: 0xe9f0fc,
      roughness: 0.16,
      metalness: 0.92,
    });
    const crimsonAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0xd92626,
      roughness: 0.28,
      metalness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });
    disposables.push(
      porcelainMat,
      royalBlueBezelMat,
      deepHandsMat,
      chromeTrimMat,
      crimsonAccentMat
    );

    // Part 1: Sculpted Porcelain Medallion Core (Cylinder with chamfered feel via ExtrudeGeometry)
    const coreShape = new THREE.Shape();
    coreShape.absarc(0, 0, 1.04, 0, Math.PI * 2, false);
    const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 5,
      curveSegments: 64,
    });
    coreGeo.center();
    disposables.push(coreGeo);
    const coreMesh = new THREE.Mesh(coreGeo, porcelainMat);
    emblemGroup.add(coreMesh);

    // Part 2: Outer Royal-Blue Metallic Bezel Ring
    const bezelShape = new THREE.Shape();
    bezelShape.absarc(0, 0, 1.18, 0, Math.PI * 2, false);
    const bezelHole = new THREE.Path();
    bezelHole.absarc(0, 0, 1.01, 0, Math.PI * 2, true);
    bezelShape.holes.push(bezelHole);
    const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.27,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.04,
      bevelSegments: 5,
      curveSegments: 64,
    });
    bezelGeo.center();
    disposables.push(bezelGeo);
    const bezelMesh = new THREE.Mesh(bezelGeo, royalBlueBezelMat);
    emblemGroup.add(bezelMesh);

    // Part 3 & 4: Front & Back Brushed Chrome Inner Specular Collars
    const collarGeo = new THREE.TorusGeometry(1.015, 0.026, 18, 72);
    disposables.push(collarGeo);
    const frontCollar = new THREE.Mesh(collarGeo, chromeTrimMat);
    frontCollar.position.z = 0.168;
    emblemGroup.add(frontCollar);

    const backCollar = new THREE.Mesh(collarGeo, chromeTrimMat);
    backCollar.position.z = -0.168;
    emblemGroup.add(backCollar);

    // Part 5 & 6: Sculpted 3D Cupped Hands cradling the medallion (Left & Right)
    const handExtrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.17,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.042,
      bevelSegments: 4,
      curveSegments: 32,
    };

    const leftHandGeo = new THREE.ExtrudeGeometry(createCuppedHandShape(-1), handExtrudeSettings);
    leftHandGeo.translate(0, 0, -0.085);
    disposables.push(leftHandGeo);
    const leftHandMesh = new THREE.Mesh(leftHandGeo, deepHandsMat);
    leftHandMesh.position.z = 0.03;
    emblemGroup.add(leftHandMesh);

    const rightHandGeo = new THREE.ExtrudeGeometry(createCuppedHandShape(1), handExtrudeSettings);
    rightHandGeo.translate(0, 0, -0.085);
    disposables.push(rightHandGeo);
    const rightHandMesh = new THREE.Mesh(rightHandGeo, deepHandsMat);
    rightHandMesh.position.z = 0.03;
    emblemGroup.add(rightHandMesh);

    // Part 7: Top Arch Crown Crest echoing the arched Tulasi wordmark
    const crownGeo = new THREE.TorusGeometry(1.24, 0.036, 16, 48, Math.PI * 0.56);
    disposables.push(crownGeo);
    const crownMesh = new THREE.Mesh(crownGeo, royalBlueBezelMat);
    crownMesh.rotation.z = Math.PI * 0.22;
    emblemGroup.add(crownMesh);

    // Subtle crimson tactile shutter accent stud at top-center (echoing the "mental health" crimson)
    const studGeo = new THREE.CylinderGeometry(0.068, 0.075, 0.075, 24);
    disposables.push(studGeo);
    const studMesh = new THREE.Mesh(studGeo, crimsonAccentMat);
    studMesh.position.set(0, 1.29, 0);
    emblemGroup.add(studMesh);

    // Part 8 & 9: High-Res Logo Face Plates (Front + Back) with user's Tulasi Healthcare artwork
    const faceCanvas = createMedallionFaceCanvas();
    const faceTexture = new THREE.CanvasTexture(faceCanvas);
    faceTexture.colorSpace = THREE.SRGBColorSpace;
    faceTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    faceTexture.needsUpdate = true;
    disposables.push(faceTexture);

    const faceMat = new THREE.MeshPhysicalMaterial({
      map: faceTexture,
      roughness: 0.2,
      metalness: 0.02,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    disposables.push(faceMat);

    const faceGeo = new THREE.CircleGeometry(0.992, 64);
    disposables.push(faceGeo);

    const frontFace = new THREE.Mesh(faceGeo, faceMat);
    frontFace.position.z = 0.174;
    emblemGroup.add(frontFace);

    const backFace = new THREE.Mesh(faceGeo, faceMat);
    backFace.position.z = -0.174;
    backFace.rotation.y = Math.PI;
    emblemGroup.add(backFace);

    // Load actual Tulasi Healthcare logo PNG onto the 1024x1024 medallion texture
    let isDisposed = false;
    const logoImage = new Image();
    logoImage.crossOrigin = "anonymous";
    logoImage.onload = () => {
      if (isDisposed) return;
      paintLogoOntoCanvas(faceCanvas, logoImage);
      faceTexture.needsUpdate = true;
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    logoImage.src = logoSrc;

    // Sizing via ResizeObserver
    const resize = () => {
      if (!container || isDisposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);

    // Pause animation loop when hero is scrolled out of view
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    // Resting pose matching the editorial Cover Bleed tilt (-9deg Z, subtle 3D angle)
    const BASE_ROT_X = -0.09;
    const BASE_ROT_Y = 0.24;
    const BASE_ROT_Z = -0.16;

    emblemPivot.rotation.set(BASE_ROT_X, BASE_ROT_Y, BASE_ROT_Z);

    let currentRotX = BASE_ROT_X;
    let currentRotY = BASE_ROT_Y;
    let currentRotZ = BASE_ROT_Z;
    let currentScale = 1;
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let timeoutId = 0;

    // Static render for reduced-motion users
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    }

    const scheduleNext = () => {
      if (isDisposed || prefersReducedMotion) return;
      if (isSoftwareGl) {
        // Yield after software draw so browser UI stays responsive
        timeoutId = window.setTimeout(() => {
          rafId = requestAnimationFrame(tick);
        }, 42);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      if (isDisposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisible) {
        elapsed += dt;

        const px = pointerXRef?.current ?? 0;
        const py = pointerYRef?.current ?? 0;
        const isHov = hoveredRef.current;

        // Smooth ambient floating + pointer-responsive 3D sculpt tilt
        const floatY = Math.sin(elapsed * 1.45) * 0.055;
        const idleYaw = Math.sin(elapsed * 0.85) * 0.085;
        const idlePitch = Math.cos(elapsed * 0.7) * 0.04;

        // Decay tactile click recoil
        kickVelocityRef.current = THREE.MathUtils.damp(kickVelocityRef.current, 0, 7, dt);

        const targetRotX = BASE_ROT_X + idlePitch + py * 0.26 - kickVelocityRef.current * 0.14;
        const targetRotY = BASE_ROT_Y + idleYaw + px * 0.34 + spinTargetOffsetRef.current;
        const targetRotZ = BASE_ROT_Z + (isHov ? 0.055 : 0) - px * 0.045;
        const targetScale = (isHov ? 1.055 : 1.0) - kickVelocityRef.current * 0.075;

        currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 6.5, dt);
        currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY, 5.2, dt);
        currentRotZ = THREE.MathUtils.damp(currentRotZ, targetRotZ, 6.5, dt);
        currentScale = THREE.MathUtils.damp(currentScale, targetScale, 8, dt);

        emblemPivot.position.y = floatY;
        emblemPivot.rotation.set(currentRotX, currentRotY, currentRotZ);
        emblemPivot.scale.setScalar(currentScale);

        renderer.render(scene, camera);
      }

      scheduleNext();
    };

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      io.disconnect();

      disposables.forEach((item) => item.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, [logoSrc, pointerXRef, pointerYRef]);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ width: "100%", height: "100%", position: "relative" }}
      aria-hidden="true"
    />
  );
}
