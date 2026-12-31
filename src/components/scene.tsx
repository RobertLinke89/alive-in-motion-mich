import { useEffect, useRef } from "react";
import {
  BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry, LineBasicMaterial, LineSegments,
  Mesh, MeshBasicMaterial, PerspectiveCamera, Points, PointsMaterial, Scene, TorusGeometry, WebGLRenderer, WireframeGeometry, NormalBlending,
} from "three";

/** Reads a design token as a colour three.js understands (the tokens are written in oklch). */
function tokenColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx || !value) return new Color(fallback);
  ctx.fillStyle = fallback;
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return new Color(`rgb(${r}, ${g}, ${b})`);
}

/** Three interlocked rings — M¹, M², M³ — floating behind the page and turning with the scroll. */
export default function SiteScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      canvas.style.display = "none";
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.z = 9;

    const primary = tokenColor("--primary", "#ff6a2b");
    const ink = tokenColor("--foreground", "#1c1a17");

    const rings = new Group();
    const ringMaterial = new MeshBasicMaterial({ color: primary, transparent: true, opacity: 0.8 });
    const ringGeometry = new TorusGeometry(1.5, 0.013, 12, 180);
    const tilts: [number, number, number][] = [[0, 0, 0], [Math.PI / 2, 0, Math.PI / 5], [Math.PI / 3, Math.PI / 2, 0]];
    const ringMeshes = tilts.map(([x, y, z], i) => {
      const mesh = new Mesh(ringGeometry, ringMaterial);
      mesh.rotation.set(x, y, z);
      mesh.scale.setScalar(1 - i * 0.14);
      rings.add(mesh);
      return mesh;
    });
    const shellGeometry = new WireframeGeometry(new IcosahedronGeometry(2.25, 1));
    const shellMaterial = new LineBasicMaterial({ color: ink, transparent: true, opacity: 0.13 });
    const shell = new LineSegments(shellGeometry, shellMaterial);
    rings.add(shell);
    scene.add(rings);

    const count = small ? 220 : 520;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const dustGeometry = new BufferGeometry();
    dustGeometry.setAttribute("position", new BufferAttribute(positions, 3));
    const dustMaterial = new PointsMaterial({ color: primary, size: 0.05, transparent: true, opacity: 0.7, blending: NormalBlending, depthWrite: false });
    const dust = new Points(dustGeometry, dustMaterial);
    scene.add(dust);

    let width = 0;
    let height = 0;
    let reach = 4;
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      // Half the visible width at the rings' depth, so they can travel from edge to edge on any screen.
      reach = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
      rings.scale.setScalar(width < 700 ? 0.55 : 1);
    };

    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (e: PointerEvent) => {
      pointerX = e.clientX / window.innerWidth - 0.5;
      pointerY = e.clientY / window.innerHeight - 0.5;
    };

    let scroll = 0;
    let tiltX = 0;
    let tiltY = 0;
    let frame = 0;
    const start = performance.now();
    const draw = () => {
      const t = (performance.now() - start) / 1000;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = max > 0 ? window.scrollY / max : 0;
      scroll += (target - scroll) * 0.06;
      tiltX += (pointerY - tiltX) * 0.04;
      tiltY += (pointerX - tiltY) * 0.04;

      // The rings wander from one side of the page to the other while you scroll.
      rings.position.x = Math.cos(scroll * Math.PI * 5) * reach * 0.62;
      rings.position.y = Math.sin(scroll * Math.PI * 3 + t * 0.4) * 0.5 - 0.2;
      rings.rotation.y = scroll * Math.PI * 6 + t * 0.12 + tiltY * 0.9;
      rings.rotation.x = scroll * Math.PI * 2 + tiltX * 0.9;
      ringMeshes.forEach((mesh, i) => { mesh.rotation.z += 0.0022 * (i % 2 ? -1 : 1) * (i + 1); });
      shell.rotation.y = -t * 0.05;

      dust.rotation.y = t * 0.012 + tiltY * 0.25;
      dust.position.y = ((scroll * 9 + t * 0.08) % 4) - 2;
      renderer.render(scene, camera);
    };
    const loop = () => { draw(); frame = requestAnimationFrame(loop); };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) frame = requestAnimationFrame(loop);
    };
    const onResize = () => { resize(); if (still) draw(); };

    resize();
    window.addEventListener("resize", onResize);
    if (still) draw();
    else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      ringGeometry.dispose(); ringMaterial.dispose(); shellGeometry.dispose(); shellMaterial.dispose(); dustGeometry.dispose(); dustMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas className="scene-canvas" ref={ref} aria-hidden="true" />;
}
