// Films El Camba (the site's own 3D robot) frame by frame on a transparent background. Used by robot.mjs.
import { createRoot } from "react-dom/client";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useEffect } from "react";
import { Robot } from "../../src/components/three/Robot";

const q = new URLSearchParams(location.search), close = q.get("cam") === "close", shared = { active: +(q.get("outfit") || 0), pointer: { x: 0, y: 0 } };
Math.random = () => 0.5;
function Studio() {
  const { gl, scene, camera, advance } = useThree();
  useEffect(() => {
    const env = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture; scene.environment = env; scene.environmentIntensity = 0.75;
    camera.lookAt(0, close ? 1.45 : 0.3, 0);
    let ts = 0;
    Object.assign(window, { step: async (dt: number, px: number, py: number, save: boolean) => {
      shared.pointer.x = px; shared.pointer.y = py; ts += dt; advance(ts, true);
      if (!save) return; const b: Blob = await new Promise((r) => gl.domElement.toBlob((x) => r(x!), "image/webp", 0.93)); await fetch("/frame", { method: "POST", body: b });
    }, ok: true });
  }, [gl, scene, camera, advance]);
  return <><hemisphereLight args={["#ffffff", "#1c4a30", 0.45]} /><directionalLight position={[-3, 5, 4]} intensity={1.7} color="#fffaf0" /><directionalLight position={[3, 3, -4]} intensity={4.2} color="#19e36b" /><directionalLight position={[-4, 2, -3]} intensity={3} color="#19e36b" /></>;
}
createRoot(document.getElementById("r")!).render(<Canvas dpr={1} frameloop="never" gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} camera={{ position: close ? [0.0, 1.5, 5.2] : [0, 1.2, 9.4], fov: close ? 40 : 35 }}><Studio /><Robot shared={shared} /></Canvas>);
