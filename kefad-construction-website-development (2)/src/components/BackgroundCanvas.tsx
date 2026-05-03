import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xffffff, 0.015);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x0044ff, 0.3); // Royal Blue accent
    dirLight2.position.set(-5, -5, -5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffd700, 1, 15); // Gold glow
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // --- Materials ---
    const pipeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x222222,
      metalness: 0.9,
      roughness: 0.2,
      reflectivity: 0.8,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });

    const jointMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd700, // Gold
      metalness: 1.0,
      roughness: 0.2,
    });

    const accentMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffd700, // Gold joints
      emissive: 0xaa8800,
      emissiveIntensity: 0.2,
      metalness: 1.0,
      roughness: 0.1,
    });

    const beamMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.7,
      roughness: 0.4,
    });

    // --- Geometries ---
    const pipeGeo = new THREE.CylinderGeometry(0.6, 0.6, 3.8, 32, 1, false);
    pipeGeo.rotateZ(Math.PI / 2); // Align along X axis by default

    const jointGeo = new THREE.TorusGeometry(0.62, 0.18, 16, 32);
    jointGeo.rotateY(Math.PI / 2); // Align perpendicular to X axis

    const beamGeo = new THREE.BoxGeometry(0.4, 4, 0.4);
    const foundationGeo = new THREE.BoxGeometry(1.5, 0.3, 1.5);

    // --- Scene Objects Creation ---
    const numPipes = 6;
    const pipes: THREE.Mesh[] = [];
    const joints: THREE.Mesh[] = [];
    const beams: THREE.Mesh[] = [];
    const foundations: THREE.Mesh[] = [];

    // Create infrastructure groups
    const infraGroup = new THREE.Group();
    scene.add(infraGroup);

    // Pipe positions & initial scattered states
    const scatteredPipes = Array.from({ length: numPipes }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 5 + (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 6 + 2, (Math.random() - 0.5) * 4 - 2),
      rot: new THREE.Vector3((Math.random() - 0.5) * Math.PI, (Math.random() - 0.5) * Math.PI, (Math.random() - 0.5) * Math.PI),
      scale: new THREE.Vector3(1, 1, 1),
    }));

    const alignedPipes = Array.from({ length: numPipes }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 3.8, 0, 0),
      rot: new THREE.Vector3(0, 0, 0),
      scale: new THREE.Vector3(1, 1, 1),
    }));

    for (let i = 0; i < numPipes; i++) {
      const pipe = new THREE.Mesh(pipeGeo, pipeMaterial);
      pipe.castShadow = true;
      pipe.receiveShadow = true;
      infraGroup.add(pipe);
      pipes.push(pipe);

      // Create joint rings (placed between pipes when aligned)
      if (i < numPipes - 1) {
        const joint = new THREE.Mesh(jointGeo, accentMaterial);
        infraGroup.add(joint);
        joints.push(joint);
      }

      // Create support beams
      const beam = new THREE.Mesh(beamGeo, beamMaterial);
      infraGroup.add(beam);
      beams.push(beam);

      const found = new THREE.Mesh(foundationGeo, beamMaterial);
      infraGroup.add(found);
      foundations.push(found);
    }

    // Scattered and Aligned states for Joints
    const scatteredJoints = Array.from({ length: numPipes - 1 }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2) * 5 + (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 6 - 2, (Math.random() - 0.5) * 4 + 2),
      rot: new THREE.Vector3((Math.random() - 0.5) * Math.PI, (Math.random() - 0.5) * Math.PI, (Math.random() - 0.5) * Math.PI),
    }));

    const alignedJoints = Array.from({ length: numPipes - 1 }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 3.8 + 1.9, 0, 0),
      rot: new THREE.Vector3(0, 0, 0),
    }));

    // Scattered and Aligned states for Beams & Foundations
    const scatteredBeams = Array.from({ length: numPipes }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 4 + (Math.random() - 0.5) * 3, -4 + (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 5),
      rot: new THREE.Vector3((Math.random() - 0.5) * Math.PI * 0.5, 0, (Math.random() - 0.5) * Math.PI * 0.5),
    }));

    const alignedBeams = Array.from({ length: numPipes }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 3.8, -2.5, 0),
      rot: new THREE.Vector3(0, 0, 0),
    }));

    const scatteredFoundations = Array.from({ length: numPipes }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 4 + (Math.random() - 0.5) * 2, -6 + (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2),
      rot: new THREE.Vector3(0, (Math.random() - 0.5) * Math.PI, 0),
    }));

    const alignedFoundations = Array.from({ length: numPipes }).map((_, i) => ({
      pos: new THREE.Vector3((i - 2.5) * 3.8, -4.5, 0),
      rot: new THREE.Vector3(0, 0, 0),
    }));


    // --- Water Particle System ---
    const particleCount = 400;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Start hidden inside the first pipe
      particlePositions[i * 3] = -10;
      particlePositions[i * 3 + 1] = 0;
      particlePositions[i * 3 + 2] = 0;
      particleSpeeds[i] = 0.15 + Math.random() * 0.2;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Particle Material - Royal/Light Blue water
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x0088ff, // Royal Blue
      size: 0.15,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // --- Full Screen Water Fill Plane ---
    const fillGeometry = new THREE.PlaneGeometry(50, 50);
    const fillMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x00aaff, // Lighter blue for better text visibility
      transparent: true,
      opacity: 0,
      transmission: 0.9, // Higher transmission
      thickness: 0.5,
      roughness: 0.1,
      metalness: 0,
      ior: 1.1, 
    });
    const fillPlane = new THREE.Mesh(fillGeometry, fillMaterial);
    fillPlane.position.z = 10; // In front of everything
    fillPlane.position.y = -30; // Start below screen
    scene.add(fillPlane);

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);


    // --- Scroll Handling ---
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollProgress = docHeight > 0 ? scrollTop / docHeight : 0;
    };

    // Initialize position
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Resize Handling ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    const clock = new THREE.Clock();

    const lerp = (start: number, end: number, amt: number) => {
      return (1 - amt) * start + amt * end;
    };

    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth scroll progress interpolation
      scrollProgress = lerp(scrollProgress, targetScrollProgress, 0.05);

      const time = clock.getElapsedTime();

      // Slow overall rotation for background dynamism
      infraGroup.rotation.y = time * 0.05;
      infraGroup.rotation.x = Math.sin(time * 0.03) * 0.05;

      // Map scrollProgress to animations - Hyperframe style: rapid movement and distinct phases
      
      // Phase 1: Alignment (0.0 to 0.45)
      const alignProgress = Math.min(scrollProgress / 0.45, 1.0);
      
      // Phase 2: Snap & Lock (0.45 to 0.6)
      const snapProgress = Math.max(0, Math.min((scrollProgress - 0.45) / 0.15, 1.0));
      
      // Phase 3: Operational Flow (0.55 to 1.0)
      const operationProgress = Math.max(0, Math.min((scrollProgress - 0.55) / 0.45, 1.0));

      // Animate Pipes
      pipes.forEach((pipe, i) => {
        const scattered = scatteredPipes[i];
        const aligned = alignedPipes[i];

        pipe.position.x = lerp(scattered.pos.x, aligned.pos.x, alignProgress);
        pipe.position.y = lerp(scattered.pos.y, aligned.pos.y, alignProgress);
        pipe.position.z = lerp(scattered.pos.z, aligned.pos.z, alignProgress);

        pipe.rotation.x = lerp(scattered.rot.x, aligned.rot.x, alignProgress);
        pipe.rotation.y = lerp(scattered.rot.y, aligned.rot.y, alignProgress);
        pipe.rotation.z = lerp(scattered.rot.z, aligned.rot.z, alignProgress);

        // Subtly pulse scale when they connect (at snapProgress)
        if (snapProgress > 0 && snapProgress < 1) {
          const pulse = 1.0 + Math.sin(snapProgress * Math.PI) * 0.1;
          pipe.scale.set(pulse, pulse, pulse);
        } else {
          pipe.scale.set(1, 1, 1);
        }
      });

      // Animate Joints
      joints.forEach((joint, i) => {
        const scattered = scatteredJoints[i];
        const aligned = alignedJoints[i];

        joint.position.x = lerp(scattered.pos.x, aligned.pos.x, alignProgress);
        joint.position.y = lerp(scattered.pos.y, aligned.pos.y, alignProgress);
        joint.position.z = lerp(scattered.pos.z, aligned.pos.z, alignProgress);

        joint.rotation.x = lerp(scattered.rot.x, aligned.rot.x, alignProgress);
        joint.rotation.y = lerp(scattered.rot.y, aligned.rot.y, alignProgress);
        joint.rotation.z = lerp(scattered.rot.z, aligned.rot.z, alignProgress);

        // Make joints slightly glow as they snap
        const glow = Math.max(0.2, Math.sin(snapProgress * Math.PI) * 1.5);
        if (joint.material instanceof THREE.MeshStandardMaterial) {
          joint.material.emissiveIntensity = glow;
        }
      });

      // Animate Beams & Foundations
      beams.forEach((beam, i) => {
        const scattered = scatteredBeams[i];
        const aligned = alignedBeams[i];

        beam.position.x = lerp(scattered.pos.x, aligned.pos.x, alignProgress);
        beam.position.y = lerp(scattered.pos.y, aligned.pos.y, alignProgress);
        beam.position.z = lerp(scattered.pos.z, aligned.pos.z, alignProgress);

        beam.rotation.x = lerp(scattered.rot.x, aligned.rot.x, alignProgress);
        beam.rotation.y = lerp(scattered.rot.y, aligned.rot.y, alignProgress);
        beam.rotation.z = lerp(scattered.rot.z, aligned.rot.z, alignProgress);
      });

      foundations.forEach((found, i) => {
        const scattered = scatteredFoundations[i];
        const aligned = alignedFoundations[i];

        found.position.x = lerp(scattered.pos.x, aligned.pos.x, alignProgress);
        found.position.y = lerp(scattered.pos.y, aligned.pos.y, alignProgress);
        found.position.z = lerp(scattered.pos.z, aligned.pos.z, alignProgress);

        found.rotation.y = lerp(scattered.rot.y, aligned.rot.y, alignProgress);
      });

      // Animate Water Particles
      const positions = particleGeometry.attributes.position.array as Float32Array;

      if (operationProgress > 0) {
        particleMaterial.opacity = lerp(0, 1.0, operationProgress);
        // Transition from Light Blue to Royal Blue
        if (operationProgress > 0.5) {
          particleMaterial.color.setHex(0x0044ff); // Royal Blue
        } else {
          particleMaterial.color.setHex(0x00ccff); // Light Blue
        }

        // --- Screen Fill Logic ---
        // As operationProgress goes from 0.7 to 1.0, fill the screen
        const fillStart = 0.7;
        if (scrollProgress > fillStart) {
          const fillFactor = (scrollProgress - fillStart) / (1.0 - fillStart);
          fillPlane.position.y = lerp(-30, 0, fillFactor);
          fillMaterial.opacity = lerp(0, 0.2, fillFactor); // Lower max opacity to protect text
        } else {
          fillPlane.position.y = -30;
          fillMaterial.opacity = 0;
        }
      } else {
        particleMaterial.opacity = 0;
      }

      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3;
        const iy = i * 3 + 1;
        const iz = i * 3 + 2;

        if (operationProgress > 0.1) {
          positions[ix] += particleSpeeds[i] * 3.5;
          
          if (positions[ix] > 10.5) {
            positions[ix] = -10.5;
            const angle = Math.random() * Math.PI * 2;
            const r = Math.random() * 0.45;
            positions[iy] = Math.sin(angle) * r;
            positions[iz] = Math.cos(angle) * r;
          } else {
            const angle = time * 4 + i;
            positions[iy] = lerp(positions[iy], Math.sin(angle) * 0.35, 0.15);
            positions[iz] = lerp(positions[iz], Math.cos(angle) * 0.35, 0.15);
          }
        } else {
          // Scattered/Drifting state
          positions[ix] += Math.sin(time + i) * 0.005;
          positions[iy] += Math.cos(time + i) * 0.005;
          positions[iz] += Math.sin(time*0.5 + i) * 0.005;
        }
      }
      particleGeometry.attributes.position.needsUpdate = true;

      // Camera Animation (Hyperframe Style: Tight, purposeful movement)
      // We use higher lerp values for faster "snappy" response to scroll
      const lerpSpeed = 0.08;

      if (scrollProgress < 0.25) {
        // Hero: Wide and stable
        camera.position.x = lerp(camera.position.x, 0, lerpSpeed);
        camera.position.y = lerp(camera.position.y, 0, lerpSpeed);
        camera.position.z = lerp(camera.position.z, 15, lerpSpeed);
        camera.lookAt(0, 0, 0);
      } else if (scrollProgress < 0.5) {
        // Services: Zoom in and tilt to show structure assembling
        camera.position.x = lerp(camera.position.x, 4, lerpSpeed);
        camera.position.y = lerp(camera.position.y, 2, lerpSpeed);
        camera.position.z = lerp(camera.position.z, 12, lerpSpeed);
        camera.lookAt(0, 0, 0);
      } else if (scrollProgress < 0.75) {
        // Projects: Tight side view panning across the pipeline
        camera.position.x = lerp(camera.position.x, -6, lerpSpeed);
        camera.position.y = lerp(camera.position.y, -1, lerpSpeed);
        camera.position.z = lerp(camera.position.z, 10, lerpSpeed);
        camera.lookAt(2, 0, 0);
      } else {
        // About/Contact: Macro close-up on the flow
        camera.position.x = lerp(camera.position.x, -3, lerpSpeed);
        camera.position.y = lerp(camera.position.y, -0.5, lerpSpeed);
        camera.position.z = lerp(camera.position.z, 6, lerpSpeed);
        camera.lookAt(1, 0, 0);
      }

      // Point light follows some particles or time
      pointLight.position.x = Math.sin(time) * 10;
      pointLight.position.y = 0;
      pointLight.position.z = 0.5;

      renderer.render(scene, camera);
    };

    animate();

    // --- Cleanup ---
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      
      // Clean up Three.js resources
      scene.remove(infraGroup);
      scene.remove(particleSystem);
      pipes.forEach(p => {
        p.geometry.dispose();
        if (Array.isArray(p.material)) p.material.forEach(m => m.dispose());
        else p.material.dispose();
      });
      joints.forEach(j => {
        j.geometry.dispose();
        if (Array.isArray(j.material)) j.material.forEach(m => m.dispose());
        else j.material.dispose();
      });
      beams.forEach(b => {
        b.geometry.dispose();
        if (Array.isArray(b.material)) b.material.forEach(m => m.dispose());
        else b.material.dispose();
      });
      foundations.forEach(f => {
        f.geometry.dispose();
        if (Array.isArray(f.material)) f.material.forEach(m => m.dispose());
        else f.material.dispose();
      });

      particleGeometry.dispose();
      particleMaterial.dispose();
      
      pipeGeo.dispose();
      jointGeo.dispose();
      beamGeo.dispose();
      foundationGeo.dispose();
      
      pipeMaterial.dispose();
      jointMaterial.dispose();
      accentMaterial.dispose();
      beamMaterial.dispose();

      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-20 bg-white">
      <canvas
        ref={canvasRef}
        className="w-full h-full pointer-events-none opacity-40"
      />
    </div>
  );
};
