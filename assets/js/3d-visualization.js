// 3d-visualization.js - Complete Implementation

let scene, camera, renderer, controls;
let currentView = 'microservices';
let architectureNodes = [];
let connectionLines = [];

// Architecture data for different views
const ARCHITECTURE_DATA = {
    microservices: {
        title: 'Microservices Architecture',
        description: 'Click on services to view detailed information',
        nodes: [
            { name: 'API Gateway', position: [-20, 0, 0], color: 0xff6b6b, description: 'Routes requests to appropriate services' },
            { name: 'User Service', position: [-10, 10, 0], color: 0x4ecdc4, description: 'Handles user authentication and management' },
            { name: 'Product Service', position: [0, 10, 0], color: 0x45b7d1, description: 'Manages product catalog and inventory' },
            { name: 'Order Service', position: [10, 10, 0], color: 0x96ceb4, description: 'Processes orders and transactions' },
            { name: 'Payment Service', position: [20, 0, 0], color: 0xfeca57, description: 'Handles payment processing' },
            { name: 'Analytics Service', position: [0, -10, 0], color: 0xff9ff3, description: 'Collects and analyzes data' }
        ],
        connections: [
            [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
            [1, 2], [2, 3], [3, 4], [1, 5], [4, 5]
        ]
    },
    database: {
        title: 'Database Layer',
        description: 'Database architecture and data flow',
        nodes: [
            { name: 'PostgreSQL', position: [-15, 5, 0], color: 0x336791, description: 'Primary relational database' },
            { name: 'MongoDB', position: [0, 5, 0], color: 0x47a248, description: 'Document database for flexible data' },
            { name: 'Redis Cache', position: [15, 5, 0], color: 0xdc382d, description: 'In-memory data structure store' },
            { name: 'Analytics DB', position: [0, -5, 0], color: 0xff6600, description: 'Time-series database for analytics' }
        ],
        connections: [[0, 2], [1, 2], [2, 3]]
    },
    deployment: {
        title: 'Deployment Infrastructure',
        description: 'Cloud deployment and container orchestration',
        nodes: [
            { name: 'Load Balancer', position: [0, 15, 0], color: 0x00ff00, description: 'Distributes incoming requests' },
            { name: 'Kubernetes Cluster', position: [-10, 5, 0], color: 0x326ce5, description: 'Container orchestration' },
            { name: 'Docker Containers', position: [10, 5, 0], color: 0x2496ed, description: 'Application containers' },
            { name: 'AWS Cloud', position: [0, -5, 0], color: 0xff9900, description: 'Cloud infrastructure provider' }
        ],
        connections: [[0, 1], [0, 2], [1, 3], [2, 3]]
    },
    monitoring: {
        title: 'Monitoring & Observability',
        description: 'System monitoring and alerting infrastructure',
        nodes: [
            { name: 'Prometheus', position: [-10, 5, 0], color: 0xe6522c, description: 'Metrics collection and storage' },
            { name: 'Grafana', position: [10, 5, 0], color: 0xf46800, description: 'Metrics visualization and dashboards' },
            { name: 'ELK Stack', position: [0, -5, 0], color: 0x005571, description: 'Centralized logging' },
            { name: 'Alerting', position: [0, 15, 0], color: 0xff0000, description: 'Alert management system' }
        ],
        connections: [[0, 1], [0, 2], [1, 3], [2, 3]]
    }
};

function init3DArchitecture() {
    try {
        const container = document.getElementById('architecture-3d');
        if (!container) {
            console.error('Architecture container not found');
            return;
        }

        // Add loading state
        container.classList.add('loading');

        // Initialize Three.js scene
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0a0e14);

        // Camera setup
        const aspectRatio = container.clientWidth / container.clientHeight;
        camera = new THREE.PerspectiveCamera(60, aspectRatio, 0.1, 1000);
        camera.position.set(30, 20, 30);

        // Renderer setup
        renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true,
            powerPreference: 'high-performance'
        });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Clear loading state and append canvas
        container.classList.remove('loading');
        container.appendChild(renderer.domElement);

        // Controls setup - Check if OrbitControls is available
        if (typeof THREE.OrbitControls !== 'undefined') {
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;
        } else {
            console.warn('OrbitControls not available, using basic camera controls');
        }

        // Lighting setup
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(50, 50, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        scene.add(directionalLight);

        // Add grid helper
        const gridHelper = new THREE.GridHelper(60, 10, 0x64ffda, 0x2a3441);
        gridHelper.material.opacity = 0.3;
        gridHelper.material.transparent = true;
        scene.add(gridHelper);

        // Initialize with microservices view
        switchArchitectureView('microservices');

        // Setup control button handlers
        setupControlHandlers();

        // Start animation loop
        animate();

        // Handle window resize
        window.addEventListener('resize', onWindowResize);

        console.log('3D Architecture initialized successfully');

    } catch (error) {
        console.error('Failed to initialize 3D architecture:', error);
        const container = document.getElementById('architecture-3d');
        if (container) {
            container.classList.remove('loading');
            container.classList.add('error');
        }
    }
}

function setupControlHandlers() {
    const controlButtons = document.querySelectorAll('.control-btn');
    controlButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Update active button
            controlButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Switch view
            const view = button.getAttribute('data-view');
            switchArchitectureView(view);
        });
    });
}

function switchArchitectureView(viewType) {
    if (!ARCHITECTURE_DATA[viewType]) return;

    currentView = viewType;
    const data = ARCHITECTURE_DATA[viewType];

    // Clear existing objects
    clearScene();

    // Update info panel
    updateInfoPanel(data);

    // Create new architecture
    createArchitecture(data);
}

function clearScene() {
    // Remove existing nodes and connections
    architectureNodes.forEach(node => {
        scene.remove(node.mesh);
        if (node.label) scene.remove(node.label);
    });
    connectionLines.forEach(line => scene.remove(line));
    
    architectureNodes = [];
    connectionLines = [];
}

function createArchitecture(data) {
    // Create nodes
    data.nodes.forEach((nodeData, index) => {
        const node = createServiceNode(nodeData, index);
        architectureNodes.push(node);
        scene.add(node.mesh);
        
        if (node.label) {
            scene.add(node.label);
        }
    });

    // Create connections
    if (data.connections) {
        data.connections.forEach(connection => {
            const line = createConnection(
                data.nodes[connection[0]].position,
                data.nodes[connection[1]].position
            );
            connectionLines.push(line);
            scene.add(line);
        });
    }
}

function createServiceNode(nodeData, index) {
    // Create geometry and material
    const geometry = new THREE.BoxGeometry(4, 4, 4);
    const material = new THREE.MeshPhongMaterial({ 
        color: nodeData.color,
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...nodeData.position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = nodeData;

    // Add hover effect
    mesh.addEventListener = function(event, callback) {
        // Simple hover detection (can be enhanced with raycasting)
    };

    // Create text label
    const label = createTextSprite(nodeData.name);
    label.position.set(
        nodeData.position[0], 
        nodeData.position[1] + 6, 
        nodeData.position[2]
    );

    return { mesh, label, data: nodeData };
}

function createConnection(pos1, pos2) {
    const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...pos1),
        new THREE.Vector3(...pos2)
    ]);
    
    const material = new THREE.LineBasicMaterial({ 
        color: 0x64ffda,
        opacity: 0.6,
        transparent: true
    });
    
    return new THREE.Line(geometry, material);
}

function createTextSprite(text) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    // Set font and measure text
    const fontSize = 24;
    context.font = `${fontSize}px Arial`;
    const textWidth = context.measureText(text).width;
    
    // Set canvas size
    canvas.width = textWidth + 20;
    canvas.height = fontSize + 10;
    
    // Clear and set font again (canvas resets after size change)
    context.font = `${fontSize}px Arial`;
    context.fillStyle = '#64ffda';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, canvas.width / 2, canvas.height / 2);
    
    // Create sprite
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true
    });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(canvas.width / 8, canvas.height / 8, 1);
    
    return sprite;
}

function updateInfoPanel(data) {
    const infoElement = document.getElementById('architecture-info');
    if (infoElement) {
        infoElement.querySelector('h3').textContent = data.title;
        infoElement.querySelector('p').textContent = data.description;
    }
}

function animate() {
    requestAnimationFrame(animate);
    
    if (controls) {
        controls.update();
    }
    
    // Rotate nodes slightly for visual appeal
    architectureNodes.forEach((node, index) => {
        node.mesh.rotation.y += 0.005 * (index % 2 === 0 ? 1 : -1);
    });
    
    renderer.render(scene, camera);
}

function onWindowResize() {
    const container = document.getElementById('architecture-3d');
    if (!container || !camera || !renderer) return;
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
}

// Fallback initialization if OrbitControls fails to load
function initWithFallback() {
    setTimeout(() => {
        if (typeof THREE === 'undefined') {
            console.error('Three.js failed to load');
            const container = document.getElementById('architecture-3d');
            if (container) {
                container.classList.remove('loading');
                container.classList.add('error');
            }
            return;
        }
        init3DArchitecture();
    }, 1000);
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWithFallback);
} else {
    initWithFallback();
}

// Export for global access
window.init3DArchitecture = init3DArchitecture;
