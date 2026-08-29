// VoxelAssetLoader.ts
// Utility for loading and managing .vox building assets in the Three.js scene

import * as THREE from 'three';

interface BuildingConfig {
  file?: string;
  files?: string[];
  scale: number;
  color: string;
  glowColor: string;
  category: string;
}

interface CityAssets {
  version: string;
  buildings: Record<string, BuildingConfig>;
  resources: Record<string, {
    icon: string;
    color: string;
    softColor: string;
    unit: string;
  }>;
  agentTypes: Record<string, {
    name: string;
    description: string;
    icon: string;
    buildingType: string;
    skillFile: string;
  }>;
  cityLayout: {
    gridSize: number;
    cellSize: number;
    buildingSpacing: number;
    zones: Record<string, {
      description: string;
      buildingTypes: string[];
      radius: number;
      offsetAngle: number;
    }>;
  };
}

let assetsCache: CityAssets | null = null;

export async function loadCityAssets(): Promise<CityAssets> {
  if (assetsCache) return assetsCache;

  const response = await fetch('/assets/city-assets.json');
  assetsCache = await response.json();
  return assetsCache;
}

export function getBuildingConfig(
  assets: CityAssets,
  buildingType: string
): BuildingConfig | null {
  return assets.buildings[buildingType] || null;
}

export function getBuildingFile(
  config: BuildingConfig,
  index: number = 0
): string {
  if (config.files) {
    return config.files[index % config.files.length];
  }
  return config.file || '';
}

export function getResourceColor(
  assets: CityAssets,
  resource: string
): string {
  return assets.resources[resource]?.color || '#888888';
}

export function getResourceIcon(
  assets: CityAssets,
  resource: string
): string {
  return assets.resources[resource]?.icon || '?';
}

// Generate a simple procedural building as fallback while .vox loads
export function createFallbackBuilding(
  type: string,
  config: BuildingConfig
): THREE.Group {
  const group = new THREE.Group();
  const color = new THREE.Color(config.color);

  let height: number;
  let width: number;
  let depth: number;

  switch (type) {
    case 'residential':
      height = 1;
      width = 0.8;
      depth = 0.8;
      break;
    case 'small-commercial':
      height = 1.5;
      width = 1.2;
      depth = 1.0;
      break;
    case 'factory':
      height = 2;
      width = 2;
      depth = 1.5;
      break;
    case 'hq':
      height = 3;
      width = 1.5;
      depth = 1.5;
      break;
    default:
      height = 1;
      width = 1;
      depth = 1;
  }

  const geometry = new THREE.BoxGeometry(width, height, depth);
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.7,
    metalness: 0.3,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = height / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  group.add(mesh);

  // Add glow outline for active buildings
  const glowGeometry = new THREE.BoxGeometry(
    width + 0.05,
    height + 0.05,
    depth + 0.05
  );
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(config.glowColor),
    transparent: true,
    opacity: 0,
    side: THREE.BackSide,
  });
  const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
  glowMesh.position.y = height / 2;
  group.add(glowMesh);

  return group;
}

// Calculate building position on the isometric grid
export function getBuildingPosition(
  index: number,
  zone: string,
  layout: CityAssets['cityLayout']
): { x: number; y: number; z: number } {
  const zoneConfig = layout.zones[zone];
  if (!zoneConfig) return { x: 0, y: 0, z: 0 };

  const angle = (zoneConfig.offsetAngle * Math.PI) / 180;
  const cellSize = layout.cellSize + layout.buildingSpacing;

  // Spiral placement within zone radius
  const spiralAngle = angle + index * 0.8;
  const spiralRadius = Math.sqrt(index + 1) * cellSize * 0.5;

  const x = Math.cos(spiralAngle) * spiralRadius;
  const z = Math.sin(spiralAngle) * spiralRadius;

  return { x, y: 0, z };
}
