"use client";
import React, { useRef, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function BotModel() {
  const botRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/vision-bot-animated.glb");

  const direction = useRef(1);
  const speed = useRef(0.003 + Math.random() * 0.002);

  useEffect(() => {
    if (botRef.current) {
      botRef.current.rotation.set(0, 0, 0);
      botRef.current.position.set(0, 0, 0);
    }

    const interval = setInterval(() => {
      direction.current *= -1;
      speed.current = 0.002 + Math.random() * 0.003;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const bot = botRef.current;
    if (bot) {
      bot.position.y = Math.sin(t * 2) * 0.05 + 0.05;
      bot.position.x += speed.current * direction.current;
      if (bot.position.x > 0.2 || bot.position.x < -0.2) direction.current *= -1;

      bot.rotation.y = Math.sin(t) * 0.2;
      bot.rotation.z = Math.sin(t * 1.5) * 0.1;
    }
  });

  return <primitive ref={botRef} object={scene} scale={[1.9, 1.3, 1.4]} />;
}
