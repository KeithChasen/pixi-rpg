import { config } from '../../../../config';

export function generateMap() {
	let mapData = [];
	for (let y = 0; y < config.MAP_HEIGHT; y++) {
		let row = [];
		for (let x = 0; x < config.MAP_WIDTH; x++) {
			let rnd = Math.random();

			if (rnd < 0.6) row.push(config.TILE_TYPES.GRASS);
			else if (rnd < 0.8) row.push(config.TILE_TYPES.DIRT);
			else if (rnd < 0.9) row.push(config.TILE_TYPES.WALL);
			else row.push(config.TILE_TYPES.WATER);
		}
		mapData[y] = row;
	}
	return mapData;
}
