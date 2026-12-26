import * as THREE from "three";

const tau = 2 * Math.PI;
function spine(t: number) {
  return new THREE.Vector3(
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -1.05 * Math.sin(3 * t),
  );
}

// Sweep a soft rectangular cross section around a closed trefoil.
function sculpture(compact: boolean) {
  const steps = compact ? 208 : 352,
    sides = compact ? 48 : 80;
  const pos: number[] = [],
    normals: number[] = [],
    uv: number[] = [],
    indices: number[] = [],
    occlusion: number[] = [];
  const centers = Array.from({ length: 60 }, (_, i) => spine((i * tau) / 60));
  const ring = (t: number, s: number) => {
    const axis = spine(t + 0.001)
      .sub(spine(t - 0.001))
      .normalize();
    const u = new THREE.Vector3(-axis.y, axis.x, 0)
      .normalize()
      .applyAxisAngle(axis, 0.48 * Math.sin(3 * t + 0.7) + 0.24);
    const v = new THREE.Vector3().crossVectors(axis, u);
    const soft = (x: number) => x * Math.pow(0.0001 + x * x, -0.19);
    return spine(t)
      .addScaledVector(u, 0.724 * soft(Math.cos(s)))
      .addScaledVector(v, 0.53 * soft(Math.sin(s)));
  };
  for (let i = 0; i <= steps; i++) {
    const t = (tau * i) / steps;
    for (let j = 0; j <= sides; j++) {
      const s = (tau * j) / sides;
      const p = ring(t, s);
      const normal = ring(t, s + 0.001)
        .sub(ring(t, s - 0.001))
        .cross(ring(t + 0.001, s).sub(ring(t - 0.001, s)))
        .normalize();
      let shade = 0;
      for (const c of centers) {
        const x = c.x - p.x,
          y = c.y - p.y,
          z = c.z - p.z;
        shade +=
          Math.max(0, x * normal.x + y * normal.y + z * normal.z) /
          Math.pow(0.25 + x * x + y * y, 2);
      }
      occlusion.push(Math.exp(-0.34 * shade));
      pos.push(...p.toArray());
      normals.push(...normal.toArray());
      uv.push(i / steps, j / sides);
      if (i < steps && j < sides) {
        const k = i * (sides + 1) + j,
          l = k + sides + 1;
        indices.push(k, k + 1, l, l, k + 1, l + 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute("ao", new THREE.Float32BufferAttribute(occlusion, 1));
  geo.setIndex(indices);
  geo.center();
  return geo;
}

// Reflections of studio panels, evaluated in camera space without HDR downloads.
const vertexShader = `
attribute float ao;
varying vec3 N,V;
varying vec2 st;
varying float shade;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  N=normalMatrix*normal;V=-p.xyz;st=uv;shade=ao;
  gl_Position=projectionMatrix*p;
}`;
const fragmentShader = `
varying vec3 N,V;
varying vec2 st;
varying float shade;
uniform float lightMode;
float band(float d,float w,float f){return 1.-smoothstep(w,w+f,abs(d));}
void main(){
  vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
  float a=r.y+.24*r.x-.10*r.z;
  float b=r.x-.23*r.y;
  float metal=.018+.04*lightMode+.16*max(a,0.);
  metal+=1.25*band(a-.61,.08,.32);
  metal+=.54*band(a-.35,.008,.035);
  metal+=.36*band(a+.57,.11,.27);
  metal+=1.15*band(b+.66,.05,.21)*smoothstep(-.46,.1,r.z);
  metal+=.83*band(b-.94,.02,.12);
  metal+=.28*band(r.z+.75,.07,.18);
  metal+=.65*pow(1.-max(dot(n,v),0.),4.);
  vec3 color=vec3(.88,.93,1.)*metal;
  float orange=band(r.y+.19*r.x+.28,.015,.095)*smoothstep(-.9,.65,r.x);
  color=mix(color,vec3(1.65,.124,.014),orange*.9);
  float seam=abs(st.y-.30);
  float aa=min(.006,fwidth(st.y));
  color*=1.-.86*band(seam,.011,aa+.001);
  color=mix(color,vec3(1.42,.115,.009),band(seam,.005,aa+.001));
  color*=shade*(.78+.22*n.y);
  color+=.008*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.545)-.5);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`;

export function mountTitanium(canvas: HTMLCanvasElement) {
  const compact =
    innerWidth < 800 || document.documentElement.dataset.performance !== "high";
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { lightMode: { value: 0 } },
  });
  const object = new THREE.Mesh(sculpture(compact), material);
  object.position.set(0.24, 0.23, 0);
  scene.add(object);
  const hero = canvas.closest("section")!;
  const root = document.documentElement;
  let frame = 0,
    last = 0,
    time = 0,
    x = 0,
    y = 0,
    scroll = 0,
    active = false,
    lost = false;
  function draw(now: number) {
    frame = 0;
    if (!active || document.hidden || lost || canvas.dataset.paused === "true")
      return;
    frame = requestAnimationFrame(draw);
    const elapsed = now - last;
    if (elapsed < (compact ? 32 : 16)) return;
    const dt = Math.min(0.06, elapsed / 1000);
    last = now;
    time += dt;
    const k = 1 - Math.exp(-5 * dt);
    object.rotation.x +=
      (-0.23 + 0.14 * Math.sin(time * 0.57) + y * 0.48 - object.rotation.x) * k;
    object.rotation.y +=
      (0.32 + 0.27 * Math.sin(time * 0.42) + x * 0.67 - object.rotation.y) * k;
    object.rotation.z = 0.31 + 0.14 * Math.sin(time * 0.34) + scroll * 0.46;
    camera.position.set(scroll * 1.55, scroll * 0.7, 14.6 - scroll * 0.7);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
  }
  function restart() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }
  function resize() {
    const side = canvas.clientWidth;
    if (!side) return;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio || 1,
        compact ? 1.25 : 1.5,
        (compact ? 720 : 1080) / side,
      ),
    );
    renderer.setSize(side, side, false);
    measure();
  }
  function measure() {
    if (!active || document.hidden) return;
    const rect = hero.getBoundingClientRect();
    scroll = THREE.MathUtils.clamp(-rect.top / Math.max(1, rect.height), 0, 1);
  }
  function pointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const rect = hero.getBoundingClientRect();
    x = (event.clientX - rect.left) / rect.width - 0.5;
    y = (event.clientY - rect.top) / rect.height - 0.5;
  }
  function reset() {
    x = 0;
    y = 0;
  }
  function theme() {
    material.uniforms.lightMode.value = root.classList.contains("dark") ? 0 : 1;
  }
  function onLost(e: Event) {
    e.preventDefault();
    lost = true;
    delete canvas.dataset.ready;
  }
  function restore() {
    lost = false;
    restart();
  }
  const view = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) measure();
    restart();
  });
  const size = new ResizeObserver(resize);
  const colors = new MutationObserver(theme);
  theme();
  resize();
  size.observe(canvas);
  view.observe(canvas);
  colors.observe(root, { attributes: true, attributeFilter: ["class"] });
  hero.addEventListener("pointermove", pointer);
  hero.addEventListener("pointerleave", reset);
  window.addEventListener("scroll", measure, { passive: true });
  document.addEventListener("visibilitychange", restart);
  canvas.addEventListener("rhr-playback", restart);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", restore);
  return () => {
    cancelAnimationFrame(frame);
    view.disconnect();
    size.disconnect();
    colors.disconnect();
    hero.removeEventListener("pointermove", pointer);
    hero.removeEventListener("pointerleave", reset);
    window.removeEventListener("scroll", measure);
    document.removeEventListener("visibilitychange", restart);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", restore);
    canvas.removeEventListener("rhr-playback", restart);
    object.geometry.dispose();
    material.dispose();
    renderer.dispose();
    delete canvas.dataset.ready;
  };
}
