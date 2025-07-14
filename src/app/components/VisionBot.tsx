"use client";

import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import ChatBox from "./ChatBox";

function BotModel({ onToggleChat }: { onToggleChat: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/vision-bot.glb") as { scene: THREE.Group };
  const armRef = useRef<THREE.Bone | null>(null);
  const waving = useRef(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // 👁️ Mouse Tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 🦴 Find Arm Bone
  useEffect(() => {
    const bone = scene.getObjectByName("UpperArm.R");
    if (bone && bone instanceof THREE.Bone) {
      armRef.current = bone;
    } else {
      console.warn("⚠️ Arm bone not found");
    }
  }, [scene]);

  // 🎯 Follow Mouse
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += (mouse.x * 0.5 - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-mouse.y * 0.3 - groupRef.current.rotation.x) * 0.05;
    }
  });

  const handleClick = () => {
    // 👋 Wave
    if (armRef.current && !waving.current) {
      waving.current = true;
      armRef.current.rotation.x = -1;
      setTimeout(() => {
        if (armRef.current) armRef.current.rotation.x = 0;
        waving.current = false;
      }, 1500);
    }

    // 🎤 Toggle Chat
    onToggleChat();
  };

  return (
    <group ref={groupRef} onClick={handleClick} scale={1.2}>
      <primitive object={scene} />
    </group>
  );
}

export default function VisionBot() {
  const [showChat, setShowChat] = useState(false);

  const toggleChat = () => {
    // 🟢 Play sound only when opening
    if (!showChat) {
      const audio = new Audio("/HI.mp3");
      audio.play().catch((e) => console.error("Audio error", e));
    }
    setShowChat((prev) => !prev);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-row-reverse items-end gap-4">
      {/* 🤖 Bot */}
      <div className="w-[200px] h-[200px]">
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} />
          <BotModel onToggleChat={toggleChat} />
          <OrbitControls enableZoom={false} enableRotate={false} />
        </Canvas>
      </div>

      {/* 💬 Chat */}
      {showChat && (
        <div className="w-[320px] h-[400px] transition-all duration-300 transform scale-100 opacity-100">
          <ChatBox onClose={() => setShowChat(false)} />
        </div>
      )}
    </div>
  );
}
