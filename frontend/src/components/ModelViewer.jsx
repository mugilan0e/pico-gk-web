import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center } from '@react-three/drei'
import { STLLoader } from 'three-stdlib'
import * as THREE from 'three'

function STLModel({ url }) {
    const meshRef = useRef()

    useEffect(() => {
        if (!url) return

        const loader = new STLLoader()
        loader.load(
            url,
            (geometry) => {
                if (meshRef.current) {
                    meshRef.current.geometry = geometry
                    geometry.center()
                }
            },
            undefined,
            (error) => {
                console.error('Error loading STL:', error)
            }
        )
    }, [url])

    return (
        <mesh ref={meshRef} castShadow receiveShadow>
            <meshStandardMaterial
                color="#5678a5"
                metalness={0.6}
                roughness={0.3}
            />
        </mesh>
    )
}

export default function ModelViewer({ modelUrl, loading }) {
    if (loading) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                    <svg className="animate-spin h-12 w-12 mx-auto mb-4 text-primary-500" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <p className="text-dark-400">Generating your model...</p>
                </div>
            </div>
        )
    }

    if (!modelUrl) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="text-center text-dark-500">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <p>Generate a model to see it here</p>
                </div>
            </div>
        )
    }

    return (
        <Canvas
            camera={{ position: [0, 0, 100], fov: 50 }}
            shadows
            className="w-full h-full"
        >
            <color attach="background" args={['#0a0a0a']} />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            <Center>
                <STLModel url={modelUrl} />
            </Center>

            <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                autoRotate={true}
                autoRotateSpeed={2}
            />

            <gridHelper args={[100, 20, '#2f333f', '#1a1d24']} />
        </Canvas>
    )
}
