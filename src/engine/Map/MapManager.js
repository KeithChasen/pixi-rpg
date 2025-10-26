import { Container } from 'pixi.js';
import { config } from '../../../config';
import { createTile } from './utils/graphics';
import { generateMap } from './utils/procedural';

export class MapManager extends Container {
	mapData = [];

	constructor() {
		super();
		// this.mapData = generateMap();
		this.mapData = config.MAP;
		console.log(this.mapData);
	}

	getMapData() {
		return this.mapData;
	}

	getTileTypes() {
		return config.TILE_TYPES;
	}

	drawMap() {
		let tiles = [];
		for (let y = 0; y < config.MAP_HEIGHT; y++) {
			tiles[y] = [];
			for (let x = 0; x < config.MAP_WIDTH; x++) {
				const mapDataItem = this.mapData[y][x];
				const tileColor = config.TILE_COLORS[mapDataItem];
				let g = createTile(x, y, tileColor);
				this.addChild(g);
				tiles[y][x] = g;
			}
		}
	}
}
