import { Container, Graphics } from 'pixi.js';
import { config } from '../../config';

export class Player extends Container {
	keys = {};

	mapData = null;
	tileTypes = null;

	playerPos = { x: 0, y: 0 };

	constructor(mapData) {
		super();

		this.mapData = mapData;

		this.playerPos = {
			x: (config.MAP_WIDTH * config.TILE_SIZE) / 2,
			y: (config.MAP_HEIGHT * config.TILE_SIZE) / 2,
		};

		window.addEventListener('keydown', e => (this.keys[e.key] = true));
		window.addEventListener('keyup', e => (this.keys[e.key] = false));

		//draw player
		const graphics = new Graphics();
		graphics.fill(0xff0000);
		graphics.rect(
			-config.TILE_SIZE / 2,
			-config.TILE_SIZE / 2,
			config.TILE_SIZE / 2,
			config.TILE_SIZE / 2
		);
		graphics.fill();
		this.addChild(graphics);
	}

	canMove(px, py) {
		// Player collision box dimensions (half tile size)
		const playerHalfSize = config.TILE_SIZE / 4;

		// Calculate the four corners of the player's collision box
		const left = px - playerHalfSize;
		const right = px + playerHalfSize;
		const top = py - playerHalfSize;
		const bottom = py + playerHalfSize;

		// Convert to tile coordinates
		const leftTile = Math.floor(left / config.TILE_SIZE);
		const rightTile = Math.floor(right / config.TILE_SIZE);
		const topTile = Math.floor(top / config.TILE_SIZE);
		const bottomTile = Math.floor(bottom / config.TILE_SIZE);

		// Check bounds
		if (
			leftTile < 0 ||
			rightTile >= config.MAP_WIDTH ||
			topTile < 0 ||
			bottomTile >= config.MAP_HEIGHT
		) {
			return false;
		}

		// Check collision with walls and water for all four corners
		for (let tileY = topTile; tileY <= bottomTile; tileY++) {
			for (let tileX = leftTile; tileX <= rightTile; tileX++) {
				const tile = this.mapData[tileY][tileX];

				// Block movement if tile is wall or water
				if (
					tile === config.TILE_TYPES.WALL ||
					tile === config.TILE_TYPES.WATER
				) {
					return false;
				}
			}
		}

		return true;
	}

	getPlayerPos() {
		return this.playerPos;
	}

	update(view) {
		let dx = 0,
			dy = 0;
		if (this.keys['ArrowUp']) dy -= config.PLAYER_SPEED;
		if (this.keys['ArrowDown']) dy += config.PLAYER_SPEED;
		if (this.keys['ArrowLeft']) dx -= config.PLAYER_SPEED;
		if (this.keys['ArrowRight']) dx += config.PLAYER_SPEED;

		let newX = this.playerPos.x + dx;
		let newY = this.playerPos.y + dy;

		if (dx !== 0 || dy !== 0) {
			if (this.canMove(newX, newY)) {
				this.playerPos.x = newX;
				this.playerPos.y = newY;
			}
		}

		// draw player in the middle of the screen
		this.position.set(view.width / 2, view.height / 2);
	}
}
