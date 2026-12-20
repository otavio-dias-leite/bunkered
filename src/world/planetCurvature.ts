import * as THREE from 'three';

export const planetCurvatureUniforms = {
  uPlanetOrigin: { value: new THREE.Vector3(0, 0, 0) },
  uCurvature: { value: 0.0055 },
};

export function applyPlanetCurvature(mat: THREE.Material): void {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPlanetOrigin = planetCurvatureUniforms.uPlanetOrigin;
    shader.uniforms.uCurvature = planetCurvatureUniforms.uCurvature;

    shader.vertexShader =
      `uniform vec3 uPlanetOrigin;\nuniform float uCurvature;\n` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      `
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      vec4 worldPosCurv = modelMatrix * mvPosition;
      float cdx = worldPosCurv.x - uPlanetOrigin.x;
      float cdz = worldPosCurv.z - uPlanetOrigin.z;
      worldPosCurv.y -= uCurvature * (cdx * cdx + cdz * cdz);
      mvPosition = viewMatrix * worldPosCurv;
      gl_Position = projectionMatrix * mvPosition;
      `,
    );
  };
}
