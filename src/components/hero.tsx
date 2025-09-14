'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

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
        mount.appendChild(renderer.domElement);

        // Sapling
        const sapling = new THREE.Group();
        const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x795548, roughness: 0.8 });
        const trunkGeometry = new THREE.CylinderGeometry(0.05, 0.1, 2.5, 8);
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = -0.5;
        sapling.add(trunk);

        const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x388E3C, side: THREE.DoubleSide });
        for (let i = 0; i < 15; i++) {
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
        const particlesMaterial = new THREE.PointsMaterial({ size: 0.015, color: 0x9CCC65 });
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
            
            camera.position.x += (mousePos.current.x * 2 - camera.position.x) * 0.02;
            camera.position.y += (-mousePos.current.y * 2 - camera.position.y) * 0.02;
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

    return <div ref={mountRef} className="absolute inset-0 z-0 h-full w-full opacity-50" />;
};


// Real-time data ticker
const DataTicker = () => {
    const [data, setData] = useState(() => Array.from({ length: 10 }, () => ({ points: Math.random() * 1000 })));
    const [totalPoints, setTotalPoints] = useState(5820);

    useEffect(() => {
        const interval = setInterval(() => {
            const newPoint = { points: Math.random() * 1000 };
            setData(prevData => [...prevData.slice(1), newPoint]);
            setTotalPoints(prev => prev + Math.floor(Math.random() * 10));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute bottom-8 left-8 right-8 rounded-lg border bg-background/50 p-4 backdrop-blur-md sm:left-auto">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <div className="text-sm text-muted-foreground">Eco-Points Today</div>
                    <div className="text-2xl font-bold">{totalPoints.toLocaleString()}</div>
                </div>
                <div className="h-12 w-24">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="points" stroke="hsl(var(--primary))" fill="url(#colorPoints)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}

export default function Hero() {
    return (
        <section className="relative h-screen w-full">
            <ThreeScene />
            <div className="relative z-10 flex h-full items-center justify-center">
                <div className="container px-4 md:px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="animation-pulse inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">New Challenges Await</div>
                        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl font-headline">
                            Your Immersive Eco Adventure
                        </h1>
                        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                            Connect with nature like never before. Complete challenges, grow your virtual forest, and see your real-world impact.
                        </p>
                        <div className="mt-8 flex justify-center gap-4">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                Start a Challenge <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button size="lg" variant="outline">
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            <DataTicker />
        </section>
    );
}
