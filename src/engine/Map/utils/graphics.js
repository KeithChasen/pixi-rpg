import { Graphics } from 'pixi.js';
import { config } from '../../../../config';

export function createTile(x, y, tileColor) {
	let g = new Graphics();
	g.fill(tileColor);
	g.rect(0, 0, config.TILE_SIZE, config.TILE_SIZE);
	g.fill();
	g.x = x * config.TILE_SIZE;
	g.y = y * config.TILE_SIZE;
	return g;
}
