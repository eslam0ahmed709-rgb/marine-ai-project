let currentRPM = 100;
let scene, camera, renderer, propeller;

// ================== 3D ==================
function init3D() {
    const container = document.getElementById("propeller3d");

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / 300,
        0.1,
        1000
    );

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, 300);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Light
    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);

    propeller = new THREE.Group();

    // Shaft
    const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 2),
        new THREE.MeshStandardMaterial({ color: 0x888888 })
    );
    shaft.rotation.z = Math.PI / 2;
    propeller.add(shaft);

    // Blades
    for (let i = 0; i < 3; i++) {
        const blade = new THREE.Mesh(
            new THREE.BoxGeometry(2, 0.2, 0.05),
            new THREE.MeshStandardMaterial({ color: 0xffa500 })
        );
        blade.rotation.z = (i * Math.PI * 2) / 3;
        propeller.add(blade);
    }

    scene.add(propeller);

    camera.position.z = 5;

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    if (propeller) {
        propeller.rotation.x += currentRPM / 1000;
    }

    renderer.render(scene, camera);
}

// ================== Logic ==================
function predict() {
    let speed = parseFloat(document.getElementById("speed").value);
    let power = parseFloat(document.getElementById("power").value);
    let rpm = parseFloat(document.getElementById("rpm").value);
    let diameter = parseFloat(document.getElementById("diameter").value);

    let mode = document.querySelector('input[name="mode"]:checked').value;

    if (isNaN(speed) || isNaN(power) || isNaN(rpm) || isNaN(diameter)) {
        alert("ادخل بيانات صحيحة");
        return;
    }

    let efficiency = (speed * diameter) / (power / 1000) + Math.sin(rpm / 100);

    let bestRPM = rpm + 20;
    let bestDiameter = diameter + 0.5;
    let bestEff = efficiency + 1;

    currentRPM = bestRPM;

    document.getElementById("result").innerHTML = `
        ⚓ Current Efficiency: ${efficiency.toFixed(2)} <br>
        🔥 Optimized Efficiency: ${bestEff.toFixed(2)} <br>
        ⚙️ Best RPM: ${bestRPM} <br>
        ⚓ Best Diameter: ${bestDiameter.toFixed(2)} m <br>
        🎯 Mode: ${mode}
    `;

    init3D(); // 🔥 تشغيل 3D
}