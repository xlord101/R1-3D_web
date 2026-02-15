import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 240;
const IMAGES_PATH = '/images/ezgif-frame-';

const R1Experience = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    // Scroll progress for the entire container
    // When using native sections, the container height is determined by content
    // But we need the CANVAS animation to be driven by total scroll.
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll 0-1 of the container to frame 0-239
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        // Fast loader
        const promises = [];
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const src = `${IMAGES_PATH}${i.toString().padStart(3, '0')}.png`;
            img.src = src;
            const p = new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
            }).then(() => {
                loadedCount++;
                setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
            });
            imgArray.push(img);
            promises.push(p);
        }

        Promise.all(promises).then(() => {
            setImages(imgArray);
            setIsLoading(false);
        });

    }, []);

    // Draw frame
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const img = images[index];

        if (canvas && ctx && img) {
            const dpr = 1;

            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            const ratio = img.width / img.height;
            const canvasRatio = canvas.width / canvas.height;

            let drawWidth, drawHeight;

            if (canvasRatio > ratio) {
                drawHeight = canvas.height;
                drawWidth = canvas.height * ratio;
            } else {
                drawWidth = canvas.width;
                drawHeight = canvas.width / ratio;
            }

            const x = (canvas.width - drawWidth) / 2;
            const y = (canvas.height - drawHeight) / 2;

            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, x, y, drawWidth, drawHeight);
        }
    };

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!isLoading && images.length > 0) {
            const index = Math.min(Math.floor(latest), FRAME_COUNT - 1);
            if (images[index]) {
                requestAnimationFrame(() => renderFrame(index));
            }
        }
    });

    // Initial render
    useEffect(() => {
        if (!isLoading && images.length > 0) {
            renderFrame(0);
        }
    }, [isLoading, images]);

    if (isLoading) {
        return (
            <div style={{ height: '100vh', width: '100%', background: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#FF5705', fontFamily: 'var(--font-display)', fontSize: '24px' }}>
                INITIALIZING R1... {loadProgress}%
            </div>
        );
    }

    return (
        <div ref={containerRef} style={{ position: 'relative', background: '#000', minHeight: '600vh' }}>

            {/* Fixed Canvas Layer - Stays in background */}
            <div style={{ position: 'sticky', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, overflow: 'hidden' }}>
                <canvas ref={canvasRef} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>

            {/* Scrollable Content Layers - Naturally scrolls over the canvas using negative margin to pull up */}
            <div style={{ position: 'relative', zIndex: 10, marginTop: '-100vh' }}>

                {/* Section 1: Hero */}
                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', paddingLeft: '5%', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ amount: 0.5 }}
                        style={{ width: '90%' }}
                    >
                        <h1 style={{ fontSize: 'clamp(64px, 10vw, 120px)', color: '#fff', marginBottom: '24px' }}>RABBIT R1</h1>
                        <p style={{ fontSize: 'clamp(24px, 4vw, 48px)', fontFamily: 'var(--font-body)', fontWeight: 500, maxWidth: '600px' }}>
                            Your pocket companion.<br />Powered by LAM.
                        </p>
                    </motion.div>
                </section>

                <div style={{ height: '50vh' }} />

                {/* Section 2: Engineering */}
                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', paddingLeft: '5%', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ amount: 0.5 }}
                    >
                        <h2 style={{ fontSize: 'clamp(48px, 8vw, 120px)', color: '#fff', marginBottom: '32px', textAlign: 'left' }}>
                            VISION.<br /><span style={{ color: '#FF5705' }}>MOTION.</span>
                        </h2>
                        <div style={{ maxWidth: '500px' }}>
                            <p style={{ fontSize: 'clamp(18px, 2vw, 24px)', marginBottom: '16px' }}>
                                A rotating eye that sees. A scroll wheel that feels.
                            </p>
                            <p style={{ fontSize: '16px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Precision-tuned hardware for the era of AI.
                            </p>
                        </div>
                    </motion.div>
                </section>

                <div style={{ height: '50vh' }} />

                {/* Section 3: Engine */}
                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '5%', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ amount: 0.5 }}
                        style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                        <h2 style={{ fontSize: 'clamp(64px, 10vw, 120px)', color: '#fff', marginBottom: '24px' }}>NO APPS.</h2>
                        <p style={{ fontSize: 'clamp(20px, 3vw, 32px)', maxWidth: '600px', lineHeight: 1.4 }}>
                            Beyond LLMs. rabbitOS uses <span style={{ color: '#FF5705' }}>Large Action Models</span> to navigate interfaces so you don't have to.
                        </p>
                        <div style={{ marginTop: '32px', borderTop: '1px solid #FF5705', paddingTop: '16px' }}>
                            <p style={{ fontSize: '14px', fontFamily: 'monospace', color: '#FF5705' }}>POWERED BY OPENCLAW</p>
                        </div>
                    </motion.div>
                </section>

                <div style={{ height: '50vh' }} />

                {/* Section 4: Power */}
                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', paddingLeft: '5%', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ amount: 0.5 }}
                    >
                        <h2 style={{ fontSize: 'clamp(64px, 10vw, 120px)', color: '#fff', marginBottom: '24px' }}>ALWAYS.</h2>
                        <p style={{ fontSize: 'clamp(24px, 3vw, 32px)', maxWidth: '500px' }}>
                            Standalone 4G connectivity. All-day energy.
                        </p>
                        <p style={{ fontSize: '18px', color: '#999', marginTop: '16px', maxWidth: '400px' }}>
                            Designed to be your primary link to a world that never stops.
                        </p>
                    </motion.div>
                </section>

                {/* Section 5: Reassembly */}
                <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ amount: 0.5 }}
                        style={{ textAlign: 'center' }}
                    >
                        <h2 style={{ fontSize: 'clamp(48px, 6vw, 96px)', color: '#FF5705', marginBottom: '48px', lineHeight: 1 }}>
                            THE FUTURE<br />IS ORANGE.
                        </h2>
                        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
                            <button style={{
                                background: '#FF5705',
                                color: '#000',
                                padding: '16px 48px',
                                borderRadius: '32px',
                                fontSize: '18px',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.02em',
                                cursor: 'pointer',
                                transition: 'transform 0.2s',
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                Experience R1
                            </button>
                            <a href="#" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '4px', fontSize: '16px' }}>
                                See full specs
                            </a>
                        </div>
                    </motion.div>
                </section>
            </div>

        </div>
    );
};

export default R1Experience;
