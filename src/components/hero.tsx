'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { ArrowRight, School } from 'lucide-react';
import DemoModal from './demo-modal';

// Lightweight 3D Scene
const ThreeScene = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const mousePos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        // Sapling
        const sapling = new THREE.Group();
        const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8B5A2B, roughness: 0.8 }); // Earthy brown
        const trunkGeometry = new THREE.CylinderGeometry(0.05, 0.1, 2.5, 8);
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = -0.5;
        sapling.add(trunk);

        const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x228B22, side: THREE.DoubleSide }); // Emerald green
        for (let i = 0; i < 25; i++) {
            const leafGeometry = new THREE.CircleGeometry(0.5, 6);
            const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
            leaf.position.set(
                (Math.random() - 0.5) * 1.5,
                1 + (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 1.5
            );
            leaf.rotation.x = Math.random() * Math.PI;
            leaf.rotation.y = Math.random() * Math.PI;
            sapling.add(leaf);
        }
        scene.add(sapling);

        // Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCnt = 500;
        const posArray = new Float32Array(particlesCnt * 3);
        for (let i = 0; i < particlesCnt * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 10;
        }
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({ size: 0.02, color: 0xFFBF00 }); // Amber
        const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particleMesh);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);

        const onMouseMove = (event: MouseEvent) => {
            mousePos.current = {
                x: (event.clientX / window.innerWidth) * 2 - 1,
                y: -(event.clientY / window.innerHeight) * 2 + 1,
            };
        };
        window.addEventListener('mousemove', onMouseMove);

        const onResize = () => {
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', onResize);

        const clock = new THREE.Clock();
        const animate = () => {
            const elapsedTime = clock.getElapsedTime();
            requestAnimationFrame(animate);
            sapling.rotation.y = 0.1 * elapsedTime;
            particleMesh.rotation.y = -0.02 * elapsedTime;
            
            camera.position.x += (mousePos.current.x * 0.5 - camera.position.x) * 0.02;
            camera.position.y += (-mousePos.current.y * 0.5 - camera.position.y) * 0.02;
            camera.lookAt(scene.position);
            
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onResize);
            if(mount && renderer.domElement) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return <div ref={mountRef} className="absolute inset-0 z-0 h-full w-full opacity-40" />;
};


export default function Hero() {
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    return (
        <>
            <section className="relative h-screen w-full bg-gradient-to-b from-gray-800 to-gray-900">
                <div className="absolute inset-0 bg-black/50 z-10" />
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover z-0"
                    poster="https://picsum.photos/seed/poster/1920/1080"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4" type="video/mp4" />
                </video>
                <div className="relative z-20 flex h-full items-center justify-center">
                    <div className="container px-4 md:px-6">
                        <div className="mx-auto max-w-4xl text-center">
                            <div className="animation-pulse inline-block rounded-lg bg-primary/20 px-4 py-2 text-sm text-primary-foreground border border-primary/30">
                                Welcome to EcoAspire
                            </div>
                            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-7xl font-headline">
                                Learn, Act, Inspire: Your Eco Adventure
                            </h1>
                            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
                                A gamified learning platform for students to understand and improve our world. Complete challenges, grow your virtual forest, and see your real-world impact.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setIsDemoOpen(true)}>
                                    Explore Demo <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                                    For Schools <School className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <DemoModal open={isDemoOpen} onOpenChange={setIsDemoOpen} />
        </>
    );
}
