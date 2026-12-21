import { onCleanup, onMount } from "solid-js";
import * as THREE from "three";

export default function ThreeScene() {
  let host!: HTMLDivElement;

  onMount(() => {
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      host.classList.add("scene-fallback");
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const group = new THREE.Group();
    scene.add(group);

    const coreGeometry = new THREE.IcosahedronGeometry(1.62, 2);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x5d6dff, metalness: 0.72, roughness: 0.2,
      wireframe: true, transparent: true, opacity: 0.78,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0x182d68, emissive: 0x172b91, emissiveIntensity: 0.9,
        metalness: 0.35, roughness: 0.16, transmission: 0.22, transparent: true, opacity: 0.76,
      }),
    );
    group.add(inner);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x62e9ff, transparent: true, opacity: 0.64 });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.009, 8, 180), ringMaterial);
    ringA.rotation.set(1.04, 0.3, 0.22);
    group.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.006, 8, 180), new THREE.MeshBasicMaterial({ color: 0x9b75ff, transparent: true, opacity: 0.5 }));
    ringB.rotation.set(0.25, 1.12, -0.35);
    group.add(ringB);

    const glow = new THREE.PointLight(0x6378ff, 34, 12);
    glow.position.set(2, 2, 3);
    scene.add(glow);
    const cyanLight = new THREE.PointLight(0x37dfff, 18, 10);
    cyanLight.position.set(-3, -1, 2);
    scene.add(cyanLight);
    scene.add(new THREE.AmbientLight(0x8798ff, 1.2));

    const count = 1150;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorA = new THREE.Color(0x6378ff);
    const colorB = new THREE.Color(0x48e5ff);
    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      const c = colorA.clone().lerp(colorB, Math.random());
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
      size: 0.025, vertexColors: true, transparent: true, opacity: 0.85, sizeAttenuation: true,
    }));
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    host.addEventListener("pointermove", onPointerMove);

    const resizeObserver = new ResizeObserver(() => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(host);

    let frame = 0;
    let visible = true;
    let elapsed = 0;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(host);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      elapsed += reduced ? 0.002 : 0.008;
      mouse.x += (target.x - mouse.x) * 0.035;
      mouse.y += (target.y - mouse.y) * 0.035;
      group.rotation.y = elapsed * 0.22 + mouse.x * 0.16;
      group.rotation.x = Math.sin(elapsed * 0.6) * 0.12 + mouse.y * 0.12;
      ringA.rotation.z += reduced ? 0.0003 : 0.0018;
      ringB.rotation.x += reduced ? 0.0002 : 0.0012;
      particles.rotation.y = -elapsed * 0.025;
      particles.rotation.x = Math.sin(elapsed * 0.2) * 0.08;
      glow.position.x = 2 + mouse.x * 1.2;
      glow.position.y = 2 - mouse.y * 1.2;
      renderer.render(scene, camera);
    };
    animate();

    onCleanup(() => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((m) => m.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    });
  });

  return <div class="three-scene" ref={host} aria-label="회전하는 3D 네온 오브젝트와 파티클 배경" />;
}
