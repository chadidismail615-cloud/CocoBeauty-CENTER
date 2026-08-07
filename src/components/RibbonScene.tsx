"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";

function FlowingRibbon() {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      scroll.current = window.scrollY * 0.0008;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const geom = useMemo(() => new THREE.PlaneGeometry(18, 12, 110, 80), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uScroll.value = scroll.current;
      matRef.current.uniforms.uMouse.value.lerp(
        new THREE.Vector2(mouse.current.x, mouse.current.y),
        0.03
      );
    }
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(t * 0.08) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geom} position={[0, 0, 0]} rotation={[0, 0, 0]}>
      <shaderMaterial
        ref={matRef}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        uniforms={{
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uColorA: { value: new THREE.Color("#F1DFBE") },
          uColorB: { value: new THREE.Color("#E3C79E") },
          uColorC: { value: new THREE.Color("#F4D7B0") },
          uColorD: { value: new THREE.Color("#E8C9A0") },
        }}
        vertexShader={`
          uniform float uTime;
          uniform float uScroll;
          uniform vec2 uMouse;
          varying vec2 vUv;
          varying float vWave;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float t = uTime * 0.4 + uScroll * 3.0;
            float wave =  sin(pos.x * 0.6 + t * 1.1) * 0.55;
            wave += cos(pos.y * 0.8 + t * 0.7) * 0.45;
            wave += sin(pos.x * 1.4 - pos.y * 0.9 + t * 1.3) * 0.30;
            wave += sin((pos.x + pos.y) * 0.9 + uMouse.x * 1.4 + t * 0.5) * 0.22;
            pos.z += wave;
            pos.y += sin(pos.x * 0.5 + t * 0.6) * 0.35;
            vWave = wave;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uColorC;
          uniform vec3 uColorD;
          varying vec2 vUv;
          varying float vWave;
          void main() {
            float band = sin(vUv.y * 5.0 + uTime * 0.35 + vWave * 1.6) * 0.5 + 0.5;
            vec3 c1 = mix(uColorB, uColorA, band);
            vec3 c2 = mix(c1, uColorC, vUv.x);
            vec3 c3 = mix(c2, uColorD, smoothstep(0.2, 0.8, vUv.y + vWave * 0.15));
            float shimmer = smoothstep(0.45, 0.6, band) * 0.18;
            c3 += shimmer;
            // soft edge fade so the plane melts into the page
            float edgeX = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
            float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
            float alpha = edgeX * edgeY * 0.78;
            gl_FragColor = vec4(c3, alpha);
          }
        `}
      />
    </mesh>
  );
}

export default function RibbonScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
      dpr={[1, 1.4]}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[4, 4, 4]} intensity={1.1} color="#F1DFBE" />
      <pointLight position={[-4, -3, 3]} intensity={0.9} color="#E3C79E" />
      <FlowingRibbon />
    </Canvas>
  );
}
