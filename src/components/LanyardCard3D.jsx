import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { profile } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Generates a high-DPI canvas texture for the front or back of the 3D ID Card.
 * Automatically reflects values from src/data/portfolioData.js.
 */
function createCardTexture(side = 'front') {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 720, 1040);
  bg.addColorStop(0, '#070b16');
  bg.addColorStop(0.55, '#0c1528');
  bg.addColorStop(1, '#071122');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1040);

  // Subtle decorative glow orbs
  const orb1 = ctx.createRadialGradient(580, 180, 10, 580, 180, 340);
  orb1.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
  orb1.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, 720, 1040);

  const orb2 = ctx.createRadialGradient(140, 880, 10, 140, 880, 320);
  orb2.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
  orb2.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, 720, 1040);

  // Fine grid lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 720; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1040);
    ctx.stroke();
  }
  for (let y = 0; y <= 1040; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(720, y);
    ctx.stroke();
  }

  // Lanyard slot cutout graphic at top
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.roundRect(295, 36, 130, 22, 11);
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Outer inner frame
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(28, 28, 664, 984, 38);
  ctx.stroke();

  if (side === 'front') {
    // Top badge header
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.beginPath();
    ctx.roundRect(64, 92, 220, 44, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 20px Poppins, sans-serif';
    ctx.fillText('PORTFOLIO ID', 96, 121);

    // Status dot top-right
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(620, 114, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px Poppins, sans-serif';
    ctx.fillText('ONLINE', 530, 121);

    // Avatar ring + monogram
    const cx = 360;
    const cy = 340;
    const ringGrad = ctx.createLinearGradient(cx - 125, cy - 125, cx + 125, cy + 125);
    ringGrad.addColorStop(0, '#38bdf8');
    ringGrad.addColorStop(0.5, '#3b82f6');
    ringGrad.addColorStop(1, '#818cf8');

    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, 132, 0, Math.PI * 2);
    ctx.stroke();

    const avatarBg = ctx.createLinearGradient(cx - 115, cy - 115, cx + 115, cy + 115);
    avatarBg.addColorStop(0, '#0f172a');
    avatarBg.addColorStop(1, '#1e293b');
    ctx.fillStyle = avatarBg;
    ctx.beginPath();
    ctx.arc(cx, cy, 120, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 84px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(profile.initials || 'DEV', cx, cy + 4);

    // Name
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 42px Poppins, sans-serif';
    ctx.fillText(profile.fullName.slice(0, 22), cx, 550);

    // Role pill
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.beginPath();
    ctx.roundRect(120, 595, 480, 54, 27);
    ctx.fill();
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#7dd3fc';
    ctx.font = '600 23px Poppins, sans-serif';
    ctx.fillText('Fullstack & Frontend Developer', cx, 623);

    // Handle & details
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 22px Poppins, sans-serif';
    ctx.fillText(profile.handle, cx, 695);

    // Divider
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(76, 760);
    ctx.lineTo(644, 760);
    ctx.stroke();

    // Footer meta + mini decorative QR grid
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b';
    ctx.font = '600 18px Poppins, sans-serif';
    ctx.fillText('BADGE ID', 76, 820);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 24px monospace';
    ctx.fillText(profile.badgeId, 76, 858);

    ctx.fillStyle = '#64748b';
    ctx.font = '600 18px Poppins, sans-serif';
    ctx.fillText('FOCUS', 76, 916);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 22px Poppins, sans-serif';
    ctx.fillText('React • Cloud • AI', 76, 952);

    // Mini QR block
    const qrX = 528;
    const qrY = 815;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(qrX, qrY, 116, 116, 12);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    const pattern = [
      [1,1,1,0,1,1,1],
      [1,0,1,0,1,0,1],
      [1,1,1,0,1,1,1],
      [0,0,0,1,0,1,0],
      [1,0,1,1,0,1,1],
      [1,1,0,0,1,0,0],
      [1,1,1,0,1,1,1],
    ];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (pattern[r][c]) {
          ctx.fillRect(qrX + 12 + c * 13, qrY + 12 + r * 13, 11, 11);
        }
      }
    }
  } else {
    // Back side
    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 24px Poppins, sans-serif';
    ctx.fillText('DEVELOPER CREDENTIAL', 360, 150);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px Poppins, sans-serif';
    ctx.fillText(profile.shortName.toUpperCase(), 360, 220);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 22px Poppins, sans-serif';
    ctx.fillText('Core Capabilities', 360, 320);

    const chips = [
      'React.js & Next.js',
      'TypeScript & Tailwind',
      'Node.js & Laravel',
      'Cloud & AI Integration',
    ];
    chips.forEach((chip, i) => {
      const y = 370 + i * 78;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
      ctx.beginPath();
      ctx.roundRect(130, y, 460, 56, 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 22px Poppins, sans-serif';
      ctx.fillText(chip, 360, y + 35);
    });

    // Barcode graphic at bottom
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 34; i++) {
      const w = i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 9;
      ctx.fillRect(145 + i * 13, 830, w, 86);
    }
    ctx.fillStyle = '#64748b';
    ctx.font = '500 18px monospace';
    ctx.fillText(profile.badgeId, 360, 955);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  if (side === 'front' && profile.avatarUrl) {
    const img = new Image();
    if (/^https?:\/\//i.test(profile.avatarUrl)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (texture.userData?.disposed) return;

      const cx = 360;
      const cy = 340;
      const r = 120;
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;

      const cropSize = Math.min(iw, ih);
      const sx = (iw - cropSize) / 2;
      const sy = ih > iw ? (ih - cropSize) * 0.22 : (ih - cropSize) / 2;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, sx, sy, cropSize, cropSize, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();

      texture.needsUpdate = true;
    };
    img.src = profile.avatarUrl;
  }

  return texture;
}

export default function LanyardCard3D() {
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 560;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(3.5, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Pivot group anchored near top of frame
    const anchorY = 2.45;
    const pivot = new THREE.Group();
    pivot.position.set(0, anchorY, 0);
    scene.add(pivot);

    // Card assembly hanging below pivot
    const cardAssembly = new THREE.Group();
    cardAssembly.position.set(0, -2.55, 0);
    pivot.add(cardAssembly);

    // Rounded card body
    const cardW = 2.15;
    const cardH = 3.1;
    const radius = 0.2;
    const shape = new THREE.Shape();
    shape.moveTo(-cardW / 2 + radius, -cardH / 2);
    shape.lineTo(cardW / 2 - radius, -cardH / 2);
    shape.quadraticCurveTo(cardW / 2, -cardH / 2, cardW / 2, -cardH / 2 + radius);
    shape.lineTo(cardW / 2, cardH / 2 - radius);
    shape.quadraticCurveTo(cardW / 2, cardH / 2, cardW / 2 - radius, cardH / 2);
    shape.lineTo(-cardW / 2 + radius, cardH / 2);
    shape.quadraticCurveTo(-cardW / 2, cardH / 2, -cardW / 2, cardH / 2 - radius);
    shape.lineTo(-cardW / 2, -cardH / 2 + radius);
    shape.quadraticCurveTo(-cardW / 2, -cardH / 2, -cardW / 2 + radius, -cardH / 2);

    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015,
    });
    bodyGeo.center();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a0f1d,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    cardAssembly.add(bodyMesh);

    // Front & back textured planes
    const frontTex = createCardTexture('front');
    const backTex = createCardTexture('back');

    const faceGeo = new THREE.PlaneGeometry(cardW - 0.06, cardH - 0.06);
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTex,
      roughness: 0.25,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      transparent: true,
    });
    const frontFace = new THREE.Mesh(faceGeo, frontMat);
    frontFace.position.z = 0.044;
    cardAssembly.add(frontFace);

    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTex,
      roughness: 0.3,
      clearcoat: 0.7,
      transparent: true,
    });
    const backFace = new THREE.Mesh(faceGeo, backMat);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -0.044;
    cardAssembly.add(backFace);

    // Metallic lanyard clip at top of card
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.22,
    });
    const clipBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.12), metalMat);
    clipBase.position.set(0, cardH / 2 + 0.08, 0);
    cardAssembly.add(clipBase);

    const clipRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 12, 24), metalMat);
    clipRing.position.set(0, cardH / 2 + 0.24, 0);
    cardAssembly.add(clipRing);

    // Dynamic lanyard strap connecting top anchor to clip
    const strapMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.72,
      metalness: 0.1,
    });

    let strapMesh = null;
    const updateStrap = () => {
      const clipWorld = new THREE.Vector3(0, cardH / 2 + 0.26, 0);
      cardAssembly.localToWorld(clipWorld);

      const topLeft = new THREE.Vector3(-0.32, anchorY + 1.1, -0.05);
      const topRight = new THREE.Vector3(0.32, anchorY + 1.1, -0.05);
      const midLeft = topLeft.clone().lerp(clipWorld, 0.55);
      midLeft.x -= 0.06;
      const midRight = topRight.clone().lerp(clipWorld, 0.55);
      midRight.x += 0.06;

      const curve = new THREE.CatmullRomCurve3([
        topLeft,
        midLeft,
        clipWorld,
        midRight,
        topRight,
      ]);
      const newGeo = new THREE.TubeGeometry(curve, 24, 0.045, 8, false);
      if (strapMesh) {
        strapMesh.geometry.dispose();
        strapMesh.geometry = newGeo;
      } else {
        strapMesh = new THREE.Mesh(newGeo, strapMat);
        scene.add(strapMesh);
      }
    };

    // Spring-pendulum state
    const state = {
      rx: 0.04,
      ry: -0.22,
      rz: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      px: 0,
      py: 0,
      pvx: 0,
      pvy: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      targetRy: -0.18,
      targetRx: 0.04,
      targetPx: 0,
      targetPy: 0,
      introTime: 0,
    };

    const dom = renderer.domElement;
    dom.style.touchAction = 'none';

    const onPointerDown = (e) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      setIsDragging(true);
      dom.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      if (state.dragging) {
        const dx = (e.clientX - state.lastX) / rect.width;
        const dy = (e.clientY - state.lastY) / rect.height;
        state.lastX = e.clientX;
        state.lastY = e.clientY;

        state.vy += dx * 0.45;
        state.vx += dy * 0.35;
        state.targetPx = THREE.MathUtils.clamp(state.targetPx + dx * 2.2, -1.2, 1.2);
        state.targetPy = THREE.MathUtils.clamp(state.targetPy - dy * 1.4, -0.7, 0.7);
      } else {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        state.targetRy = nx * 0.32;
        state.targetRx = ny * 0.16;
      }
    };

    const onPointerUp = (e) => {
      state.dragging = false;
      state.targetPx = 0;
      state.targetPy = 0;
      setIsDragging(false);
      dom.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      if (!state.dragging) {
        state.targetRy = -0.18;
        state.targetRx = 0.04;
      }
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      state.introTime += dt;

      const breeze = Math.sin(state.introTime * 1.35) * 0.035;
      const desiredRy = (state.dragging ? state.ry : state.targetRy) + breeze;
      const desiredRx = state.dragging ? state.rx : state.targetRx;

      // Damped spring integration
      const stiffness = state.dragging ? 12 : 7;
      const damping = 0.88;

      if (!state.dragging) {
        state.vy += (desiredRy - state.ry) * stiffness * dt;
        state.vx += (desiredRx - state.rx) * stiffness * dt;
      }
      state.vz += (-state.px * 0.35 - state.rz) * 8 * dt;

      state.vx *= damping;
      state.vy *= damping;
      state.vz *= damping;

      state.rx += state.vx;
      state.ry += state.vy;
      state.rz += state.vz;

      // Position spring
      state.pvx += (state.targetPx - state.px) * 14 * dt;
      state.pvy += (state.targetPy - state.py) * 14 * dt;
      state.pvx *= 0.85;
      state.pvy *= 0.85;
      state.px += state.pvx;
      state.py += state.pvy;

      pivot.position.set(state.px, anchorY + state.py, 0);
      pivot.rotation.z = state.rz - state.pvx * 0.9;
      cardAssembly.rotation.x = state.rx;
      cardAssembly.rotation.y = state.ry;

      updateStrap();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
      frontTex.userData.disposed = true;
      frontTex.dispose();
      backTex.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      faceGeo.dispose();
      frontMat.dispose();
      backMat.dispose();
      strapMat.dispose();
      if (strapMesh) strapMesh.geometry.dispose();
      renderer.dispose();
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="flex flex-col items-center justify-center w-72 h-[420px] rounded-3xl bg-slate-900 text-white border border-sky-500/30 p-6 shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-sky-400 to-blue-600 p-0.5 flex items-center justify-center text-2xl font-extrabold mb-4 overflow-hidden">
          {profile.avatarUrl && !avatarFailed ? (
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              onError={() => setAvatarFailed(true)}
              className="w-full h-full rounded-full object-cover object-[center_22%]"
            />
          ) : (
            profile.initials
          )}
        </div>
        <p className="font-bold text-lg text-center">{profile.fullName}</p>
        <p className="text-xs text-sky-400 mt-1">Fullstack &amp; Frontend Developer</p>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center w-full lg:w-1/2 select-none">
      {/* Ambient cyan/blue/purple aura behind 3D badge */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-purple-600/20 blur-[90px] pointer-events-none -z-10" />

      <div
        ref={containerRef}
        className={`w-full h-[460px] sm:h-[540px] lg:h-[620px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        aria-label="Interactive 3D Developer ID Card"
      />

      <span className="mt-1 inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium text-slate-500 dark:text-slate-400 bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        {t.hero.dragHint}
      </span>
    </div>
  );
}
