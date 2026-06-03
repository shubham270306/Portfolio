"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SunSphere() {
  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Create sun material — warm orange with soft edges, no harsh white center
  const sunMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float time;
          varying vec2 vUv;
          void main() {
            vec2 center = vUv - 0.5;
            float dist = length(center);
            
            // Warm orange core — no white/yellow, matching reference
            vec3 innerColor = vec3(1.0, 0.65, 0.15);   // bright warm orange
            vec3 midColor = vec3(0.95, 0.45, 0.08);     // deeper orange
            vec3 outerColor = vec3(0.8, 0.25, 0.05);    // dark amber edge
            
            // Radial gradient
            vec3 color = mix(innerColor, midColor, smoothstep(0.0, 0.25, dist));
            color = mix(color, outerColor, smoothstep(0.15, 0.45, dist));
            
            // Crisp but smooth edge
            float alpha = 1.0 - smoothstep(0.32, 0.44, dist);
            
            // Very subtle pulsing
            alpha *= 0.85 + 0.03 * sin(time * 0.4);
            
            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  // Create soft outer glow — warm amber, not too bright
  const glowMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float time;
          varying vec2 vUv;
          void main() {
            vec2 center = vUv - 0.5;
            float dist = length(center);
            
            vec3 color = vec3(0.95, 0.5, 0.08);
            float alpha = 0.12 * exp(-dist * 4.0);
            alpha *= 0.8 + 0.08 * sin(time * 0.3 + dist * 4.0);
            
            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    sunMaterial.uniforms.time.value = time;
    glowMaterial.uniforms.time.value = time;
  });

  return (
    <group position={[0, -1.0, 0]}>
      {/* Soft outer glow — tighter */}
      <mesh ref={glowRef} position={[0, 0, -0.05]} material={glowMaterial}>
        <planeGeometry args={[4, 4]} />
      </mesh>

      {/* Sun disc */}
      <mesh ref={sunRef} material={sunMaterial}>
        <planeGeometry args={[2.4, 2.4]} />
      </mesh>
    </group>
  );
}

export default function Sun3D() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
      >
        <SunSphere />
      </Canvas>
    </div>
  );
}
