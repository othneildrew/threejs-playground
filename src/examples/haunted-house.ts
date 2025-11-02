import * as THREE from 'three';
import { OrbitControls } from 'three/addons';
import GUI from 'lil-gui';

const d = {
  showAxisHelper: true,
};

export default function spinningCube(container: HTMLElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const canvas = renderer.domElement;
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(canvas);

  // Debug Helper
  const axesHelper = new THREE.AxesHelper(40);
  const cameraHelper = new THREE.CameraHelper(camera);
  // cameraHelper.setColors(0x00ff00, 0xff0000, 0x00ff00, 0xff0000, 0x00ff00);
  scene.add(axesHelper);
  // scene.add(cameraHelper);

  // Primitives

  //// Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ roughness: 0.7 })
  );

  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  //// Moon
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(10, 20),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })
  );
  moon.position.set(-110, 50, -130);
  scene.add(moon);

  // House
  const house = new THREE.Group();

  const houseWalls = new THREE.Mesh(
    new THREE.BoxGeometry(6, 4, 5),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })
  );
  houseWalls.position.x = 5 * 0.5;
  houseWalls.position.y = 4 * 0.5;
  // houseWalls.position.z = -1;
  house.rotation.y = -Math.PI / 8;
  house.add(houseWalls);

  const houseRoof = new THREE.Mesh(
    new THREE.ConeGeometry(5, 1.5, 4),
    new THREE.MeshStandardMaterial({ color: 0xff00f0, roughness: 1 })
  );

  houseRoof.position.x = 5 * 0.5;
  // houseRoof.position.y = 4 + 0.75;
  houseRoof.position.y = 1.5 * 0.5 + 4;
  houseRoof.rotation.y = -Math.PI / 4;
  house.add(houseRoof);

  const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshStandardMaterial({ color: 0xff00ff, roughness: 0.4 })
  );

  door.position.set(2.2 + 0.5, 2.2 * 0.5, 2.5 + 0.001);

  house.add(door);

  scene.add(house);

  // camera.position.z = 20;
  // camera.position.y = 10;
  camera.position.x = 2.291179161688736;
  camera.position.y = 2.4509975959824657;
  // camera.position.z = 11.455066168567246;
  camera.position.z = 12.057964387965523;
  camera.lookAt(floor.position);

  // Lights

  //// Ambient light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  //// Directional Light
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
  directionalLight.position.set(3, 2, -8);
  scene.add(directionalLight);

  // Controls
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.update();

  const timer = new THREE.Timer();

  // Ticker
  function animate() {
    // Timer
    timer.update();
    const elapsedTime = timer.getElapsed();

    // Update controls
    controls.update();

    // The actual render call
    renderer.render(scene, camera);

    // Call tick again on next frame
    requestAnimationFrame(animate);
  }

  animate();

  // Event listeners
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // controls.addEventListener('change', () => {
  //   console.group('camera/orbit change:::');
  //   console.table(camera.position);
  //   console.log('rotation', camera.rotation);
  //   console.groupEnd();
  // });
}
