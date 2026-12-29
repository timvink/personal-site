// Drifting particle field behind the homepage hero (<canvas id="hero-canvas">).
import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("hero-canvas");
const light = matchMedia("(prefers-color-scheme: light)").matches;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
camera.position.z = 50;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const count = 2000;
const positions = new Float32Array(count * 3);
const sizes = new Float32Array(count);
const speeds = new Float32Array(count);
const offsets = new Float32Array(count);
for (let i = 0; i < count; i++) {
  positions.set([(Math.random() - 0.5) * 200, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100], i * 3);
  sizes[i] = Math.random() * 2;
  speeds[i] = 0.2 + Math.random() * 0.8;
  offsets[i] = Math.random() * Math.PI * 2;
}
const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

const material = new THREE.ShaderMaterial({
  uniforms: {
    color: { value: new THREE.Color(light ? 0xe8743f : 0xffb38a) },
    strength: { value: light ? 0.35 : 0.8 }, // embers on paper need a lighter touch than on ink
  },
  vertexShader: `
    attribute float size;
    varying float vOpacity;
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * (300.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
      vOpacity = 1.0 - ((-mvPosition.z) / 100.0);
    }`,
  fragmentShader: `
    uniform vec3 color;
    uniform float strength;
    varying float vOpacity;
    void main() {
      float r = distance(gl_PointCoord, vec2(0.5));
      if (r > 0.5) discard;
      gl_FragColor = vec4(color, pow(1.0 - r * 2.0, 1.5) * vOpacity * strength);
    }`,
  transparent: true,
  depthWrite: false,
  blending: light ? THREE.NormalBlending : THREE.AdditiveBlending,
});
const particles = new THREE.Points(geometry, material);
scene.add(particles);

function resize() {
  const { clientWidth: w, clientHeight: h } = canvas;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}
resize();
addEventListener("resize", resize);

let mouseX = 0, mouseY = 0, time = 0;
addEventListener("mousemove", (e) => {
  mouseX = (e.clientX - innerWidth / 2) * 0.025;
  mouseY = (e.clientY - innerHeight / 2) * 0.025;
});

const clock = new THREE.Clock();
function frame() {
  time += clock.getDelta() * 0.2;
  camera.position.x += (mouseX - camera.position.x) * 0.05;
  camera.position.y += (-mouseY - camera.position.y) * 0.05;
  camera.lookAt(scene.position);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] += Math.sin(time + offsets[i]) * 0.02 * speeds[i];
    positions[i3 + 1] += Math.cos(time * 0.5 + offsets[i]) * 0.02 * speeds[i];
    positions[i3 + 2] += 0.05 * speeds[i];
    if (positions[i3 + 2] > 40) {
      positions.set([(Math.random() - 0.5) * 200, (Math.random() - 0.5) * 100, -60], i3);
    }
  }
  geometry.attributes.position.needsUpdate = true;
  particles.rotation.z = time * 0.05;
  renderer.render(scene, camera);
  if (!still) requestAnimationFrame(frame);
}
frame();
