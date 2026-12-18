// =========================================
// ENDERMAN 3D HERO ANIMATION
// =========================================

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const container = document.getElementById(
    "threejs-container-ANIMATION_5"
);

if (container) {

    // =====================================
    // SCENE SETUP
    // =====================================

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        width / height,
        0.1,
        1000
    );

    camera.position.set(0, 0.1, 6.8);


    // =====================================
    // RENDERER
    // =====================================

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.setSize(width, height);

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);


    // =====================================
    // LIGHTING
    // =====================================

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        0.55
    );

    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
        0xffffff,
        0.8
    );

    directionalLight.position.set(4, 6, 5);

    scene.add(directionalLight);

    const purpleLight = new THREE.PointLight(
        0xa855f7,
        2.5,
        14
    );

    purpleLight.position.set(-2.5, 1.5, 3);

    scene.add(purpleLight);


    // =====================================
    // CHARACTER GROUP
    // =====================================

    const characterGroup = new THREE.Group();
    characterGroup.scale.set(1.2, 1.2, 1.2);
    scene.add(characterGroup);


    // =====================================
    // ENDERMAN MATERIALS
    // =====================================

    const skinMaterial = new THREE.MeshLambertMaterial({
        color: 0x0d0d12
    });

    const darkMaterial = new THREE.MeshLambertMaterial({
        color: 0x16161e
    });

    const eyeOuterMaterial = new THREE.MeshBasicMaterial({
        color: 0xa855f7
    });

    const eyeInnerMaterial = new THREE.MeshBasicMaterial({
        color: 0xf0abfc
    });


    // =====================================
    // HEAD GROUP
    // =====================================

    const headGroup = new THREE.Group();

    headGroup.position.set(0, 1.55, 0);

    characterGroup.add(headGroup);


    // =====================================
    // ENDERMAN HEAD
    // =====================================

    const headGeometry = new THREE.BoxGeometry(
        0.95,
        0.95,
        0.95
    );

    const head = new THREE.Mesh(
        headGeometry,
        skinMaterial
    );

    headGroup.add(head);


    // =====================================
    // PURPLE EYES
    // =====================================

    const eyeOuterGeometry = new THREE.BoxGeometry(
        0.28,
        0.1,
        0.04
    );

    const leftEyeOuter = new THREE.Mesh(
        eyeOuterGeometry,
        eyeOuterMaterial
    );

    leftEyeOuter.position.set(-0.24, -0.02, 0.49);

    headGroup.add(leftEyeOuter);

    const rightEyeOuter = new THREE.Mesh(
        eyeOuterGeometry,
        eyeOuterMaterial
    );

    rightEyeOuter.position.set(0.24, -0.02, 0.49);

    headGroup.add(rightEyeOuter);


    // =====================================
    // BRIGHT EYE CENTERS
    // =====================================

    const eyeInnerGeometry = new THREE.BoxGeometry(
        0.11,
        0.1,
        0.05
    );

    const leftEyeInner = new THREE.Mesh(
        eyeInnerGeometry,
        eyeInnerMaterial
    );

    leftEyeInner.position.set(-0.24, -0.02, 0.52);

    headGroup.add(leftEyeInner);

    const rightEyeInner = new THREE.Mesh(
        eyeInnerGeometry,
        eyeInnerMaterial
    );

    rightEyeInner.position.set(0.24, -0.02, 0.52);

    headGroup.add(rightEyeInner);


    // =====================================
    // SLENDER TORSO
    // =====================================

    const torsoGeometry = new THREE.BoxGeometry(
        0.78,
        1.15,
        0.42
    );

    const torso = new THREE.Mesh(
        torsoGeometry,
        darkMaterial
    );

    torso.position.set(0, 0.48, 0);

    characterGroup.add(torso);


    // =====================================
    // LONG ARMS
    // =====================================

    const armGeometry = new THREE.BoxGeometry(
        0.22,
        1.85,
        0.22
    );

    const leftArm = new THREE.Mesh(
        armGeometry,
        skinMaterial
    );

    leftArm.position.set(-0.54, 0.1, 0);

    characterGroup.add(leftArm);

    const rightArm = new THREE.Mesh(
        armGeometry,
        skinMaterial
    );

    rightArm.position.set(0.54, 0.1, 0);

    characterGroup.add(rightArm);


    // =====================================
    // LONG LEGS
    // =====================================

    const legGeometry = new THREE.BoxGeometry(
        0.22,
        1.85,
        0.22
    );

    const leftLeg = new THREE.Mesh(
        legGeometry,
        skinMaterial
    );

    leftLeg.position.set(-0.21, -1.02, 0);

    characterGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(
        legGeometry,
        skinMaterial
    );

    rightLeg.position.set(0.21, -1.02, 0);

    characterGroup.add(rightLeg);


    // =====================================
    // FLOATING ENDER PARTICLES
    // =====================================

    const particlesGroup = new THREE.Group();

    scene.add(particlesGroup);

    const particleGeometry = new THREE.BoxGeometry(
        0.08,
        0.08,
        0.08
    );

    const particles = [];

    for (let i = 0; i < 18; i++) {

        const particle = new THREE.Mesh(
            particleGeometry,
            i % 2 === 0
                ? eyeOuterMaterial
                : eyeInnerMaterial
        );

        const angle = (i / 18) * Math.PI * 2;

        const radius = 1.3 + Math.random() * 0.9;

        particle.position.set(
            Math.cos(angle) * radius,
            (Math.random() - 0.5) * 3.2,
            Math.sin(angle) * radius * 0.6
        );

        particle.userData = {
            speed: 0.5 + Math.random() * 0.7,
            offset: Math.random() * Math.PI * 2,
            baseY: particle.position.y
        };

        particlesGroup.add(particle);

        particles.push(particle);
    }


    // =====================================
    // MOUSE TRACKING
    // =====================================

    let targetMouseX = 0;
    let targetMouseY = 0;

    let currentMouseX = 0;
    let currentMouseY = 0;

    function onMouseMove(event) {

        targetMouseX =
            (event.clientX / window.innerWidth) * 2 - 1;

        targetMouseY =
            -(event.clientY / window.innerHeight) * 2 + 1;
    }

    window.addEventListener(
        "mousemove",
        onMouseMove
    );


    // =====================================
    // RESPONSIVE RESIZING
    // =====================================

    function onResize() {

        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;

        if (!newWidth || !newHeight) {
            return;
        }

        camera.aspect = newWidth / newHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            newWidth,
            newHeight
        );
    }

    window.addEventListener(
        "resize",
        onResize
    );


    // =====================================
    // ANIMATION SETTINGS
    // =====================================

    const clock = new THREE.Clock();

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    // =====================================
    // ANIMATION LOOP
    // =====================================

    function animate() {

        const time = clock.getElapsedTime();

        // Smooth mouse movement
        currentMouseX +=
            (targetMouseX - currentMouseX) * 0.08;

        currentMouseY +=
            (targetMouseY - currentMouseY) * 0.08;


        // Head follows cursor
        headGroup.rotation.y = currentMouseX * 0.55;

        headGroup.rotation.x = -currentMouseY * 0.35;


        // Body follows cursor
        characterGroup.rotation.y = currentMouseX * 0.22;

        characterGroup.rotation.x = -currentMouseY * 0.08;


        // Gentle floating movement
        characterGroup.position.y =
            Math.sin(time * 1.5) * 0.1;


        // Subtle arm movement
        leftArm.rotation.x =
            Math.sin(time * 1.5) * 0.06;

        rightArm.rotation.x =
            -Math.sin(time * 1.5) * 0.06;


        // Rotate floating particles
        particlesGroup.rotation.y = time * 0.18;


        // Animate each particle
        particles.forEach((particle) => {

            particle.position.y =
                particle.userData.baseY +
                Math.sin(
                    time * particle.userData.speed +
                    particle.userData.offset
                ) * 0.25;

            particle.rotation.x = time * 0.5;

            particle.rotation.y = time * 0.5;
        });


        // Render scene
        renderer.render(scene, camera);
    }


    // =====================================
    // START ANIMATION
    // =====================================

    if (prefersReducedMotion.matches) {

        renderer.render(scene, camera);

    } else {

        renderer.setAnimationLoop(animate);

    }


    // =====================================
    // UPDATE ON RESIZE
    // =====================================

    onResize();

}