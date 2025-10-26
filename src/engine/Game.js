import { Application } from 'pixi.js';
import { MapManager } from './Map/MapManager';
import { Player } from './Player';

export class Game {
	app = null;

	player = null;

	mapManager = null;

	async init() {
		this.app = new Application();

		await this.app.init({
			resizeTo: window,
		});

		this.app.canvas.style.position = 'absolute';

		document.body.appendChild(this.app.canvas);

		this.mapManager = new MapManager();
		this.mapManager.drawMap();

		this.app.stage.addChild(this.mapManager);

		this.player = new Player(this.mapManager.getMapData());
		this.app.stage.addChild(this.player);
	}

	start() {
		this.app &&
			this.app.ticker.add(() => {
				this.player.update(this.app.view);
				// move map
				this.mapManager.x =
					-this.player.getPlayerPos().x + this.app.view.width / 2;
				this.mapManager.y =
					-this.player.getPlayerPos().y + this.app.view.height / 2;
			});
	}
}
