"use client";

import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import ChatBox from "./ChatBox";

function BotModel({ onToggleChat }: { onToggleChat: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/viva.glb") as { scene: THREE.Group; animations: THREE.AnimationClip[] };
  const { mixer } = useAnimations(animations, groupRef);
  const armRef = useRef<THREE.Bone | null>(null);
  const waving = useRef(false);
  const [currentAnimationIndex, setCurrentAnimationIndex] = useState(0);
  const [isClicked, setIsClicked] = useState(false);

  // 🎬 Sequential Animation System
  useEffect(() => {
    console.log("🎬 GLB Animations found:", animations.length);
    animations.forEach((anim, i) => {
      console.log(`  ${i + 1}. ${anim.name} (${anim.duration}s)`);
    });

    if (mixer && animations.length > 0) {
      console.log("🎬 Starting sequential animations...");

      // Function to play current animation
      const playCurrentAnimation = (index: number) => {
        // Stop all animations first
        animations.forEach((clip) => {
          const action = mixer.clipAction(clip);
          action.stop();
        });

        // Play the current animation
        const currentClip = animations[index];
        const action = mixer.clipAction(currentClip);

        action.reset();
        action.setLoop(THREE.LoopOnce, 1); // Play once
        action.timeScale = 0.3; // Slower speed to make animations more visible
        action.setEffectiveTimeScale(0.3);
        action.setEffectiveWeight(1.0);
        action.clampWhenFinished = true;
        action.play();

        console.log(`🎬 Playing animation ${index + 1}/${animations.length}: ${currentClip.name}`);

        // Move to next animation immediately when current one finishes
        const animationDuration = currentClip.duration * 1000; // Use original duration in milliseconds
        setTimeout(() => {
          const nextIndex = (index + 1) % animations.length;
          setCurrentAnimationIndex(nextIndex);
        }, animationDuration);
      };

      // Start the sequence
      playCurrentAnimation(0);
    }
  }, [mixer, animations]);

  // 🎬 Handle animation index changes
  useEffect(() => {
    if (mixer && animations.length > 0) {
      const playCurrentAnimation = (index: number) => {
        // Stop all animations first
        animations.forEach((clip) => {
          const action = mixer.clipAction(clip);
          action.stop();
        });

        // Play the current animation
        const currentClip = animations[index];
        const action = mixer.clipAction(currentClip);

        action.reset();
        action.setLoop(THREE.LoopOnce, 1); // Play once
        action.timeScale = 0.3; // Slower speed to make animations more visible
        action.setEffectiveTimeScale(0.3);
        action.setEffectiveWeight(1.0);
        action.clampWhenFinished = true;
        action.play();

        console.log(`🎬 Playing animation ${index + 1}/${animations.length}: ${currentClip.name}`);

        // Move to next animation immediately when current one finishes
        const animationDuration = currentClip.duration * 1000; // Use original duration in milliseconds
        setTimeout(() => {
          const nextIndex = (index + 1) % animations.length;
          setCurrentAnimationIndex(nextIndex);
        }, animationDuration);
      };

      playCurrentAnimation(currentAnimationIndex);
    }
  }, [currentAnimationIndex, mixer, animations]);

  // 🎬 Update Animation Mixer
  useFrame((state, delta) => {
    if (mixer) {
      mixer.update(delta);
    }
  });

  // 🦴 Find Arm Bone
  useEffect(() => {
    const bone = scene.getObjectByName("UpperArm.R");
    if (bone && bone instanceof THREE.Bone) {
      armRef.current = bone;
    } else {
      console.warn("⚠️ Arm bone not found");
    }
  }, [scene]);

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

    // 🎯 Click visual feedback
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);

    // 🎤 Toggle Chat
    onToggleChat();
  };

    return (
    <group 
      ref={groupRef} 
      onClick={handleClick} 
      scale={isClicked ? [0.95, 1.55, 0.86] : [0.99, 1.62, 0.9]}
    >
      <primitive object={scene} />
    </group>
  );
}

export default function VisionBot() {
  const [showChat, setShowChat] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  const toggleChat = () => {
    if (!showChat) {
      // 🟢 Play sound
      const audio = new Audio("/HI.mp3");
      audio.play().catch((e) => console.error("Audio error", e));
      
      // 🤔 Show thinking animation first
      setIsThinking(true);
      
      // 📱 Open chat after thinking
      setTimeout(() => {
        setIsThinking(false);
        setShowChat(true);
      }, 2000);
    } else {
      setShowChat(false);
    }
  };

  return (
    <div className="fixed bottom-8 p-2 right-4 z-50 flex flex-row-reverse items-end gap-0 max-w-[calc(100vw-2rem)] -mb-4">
      {/* 🤖 Bot */}
      <div className="relative">
        <div className="absolute  -top-48 -left-64 w-[300px] h-[100px] sm:w-[350px] sm:h-[350px]">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 5, 5]} />

              <BotModel onToggleChat={toggleChat} />

            <OrbitControls enableZoom={false} enableRotate={false} />
          </Canvas>

          {/* 🤔 Thinking bubble */}
          {isThinking && (
            <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg border-2 border-blue-300">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
                <span className="text-xs font-medium">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* 💬 Chat */}
        {showChat && (
          <div className="absolute p-2 -top-98 right-36 w-[250px] min-h-[400px] sm:w-[320px] sm:h-[400px] transition-all duration-500 transform scale-100 opacity-100 pb-4 -ml-1 animate-in slide-in-from-right-2">
            <ChatBox onClose={() => setShowChat(false)} />
          </div>
        )}
      </div>
    </div>
  );
}
