/** @type {HTMLCanvasElement} */

const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")
const domPuntaje = document.getElementById("score");

class Control {
    constructor(x,y,ancho,alto,color){
        this.x = x;
        this.y = y;
        this.ancho = ancho;
        this.alto = alto;
        this.#addListeners();
        this.color = color;
    }

    #addListeners(){
        window.addEventListener("keydown", (event) => {
            if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key)){
                event.preventDefault();
            }
            switch (event.key) {
                case 'ArrowUp':
                    this.forward = true;
                    break;
                case 'ArrowDown':
                    this.reverse = true;
                    break;
                case 'ArrowLeft':
                    this.Left = true;
                    break;
                case 'ArrowRight':
                    this.Right = true;
                    break;
            }
        });
        window.addEventListener("keyup", (event) => {
            switch (event.key) {
                case 'ArrowUp':
                    this.forward = false;
                    break;
                case 'ArrowDown':
                    this.reverse = false;
                    break;
                case 'ArrowLeft':
                    this.Left = false;
                    break;
                case 'ArrowRight':
                    this.Right = false;
                    break;
            }
        });
    }

}

class Auto {
    constructor(x, y, ancho, alto, color) {
    this.x = x;
    this.y = y;
    this.ancho = ancho;
    this.alto = alto;
    this.angulo = 0;
    this.mirandoAbajo = false;
    this.color = color;
    }

    dibujar(){

            const { x, y, ancho, alto, color, angulo } = this;
            const inv = this.mirandoAbajo;
            const hw = ancho / 2;
            const hh = alto / 2;

            const capoY = inv ? hh - alto * 0.3 : -hh;
            const paraY = inv ? hh - alto * 0.38 : -hh + alto * 0.18;
            const lunetaY = inv ? -hh + alto * 0.18 : hh - alto * 0.28;

            ctx.save();
            ctx.translate(x + hw, y + hh);
            ctx.rotate(angulo);

            //Ruedas
            ctx.fillStyle = "#1a1a1a";
            const rW = ancho * 0.22;
            const rH = alto * 0.15;
            ctx.fillRect(-hw - rW * 0.4, -hh + alto * 0.06, rW, rH); // izq arriba
            ctx.fillRect(hw - rW * 0.6, -hh + alto * 0.06, rW, rH); // der arriba
            ctx.fillRect(-hw - rW * 0.4, -hh + alto * 0.79, rW, rH); // izq abajo
            ctx.fillRect(hw - rW * 0.6, -hh + alto * 0.79, rW, rH); // der abajo

            //Carroceria
            ctx.fillStyle = color;
            ctx.fillRect(-hw, -hh, ancho, alto);

            //Capo
            ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
            ctx.fillRect(-hw + ancho * 0.14, capoY, ancho * 0.84, alto * 0.28);

            //Parabrisas 
            ctx.fillStyle = "#b8dff5";
            ctx.fillRect(-hw + ancho * 0.14, paraY, ancho * 0.72, alto * 0.12);

            //habiculo
            ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
            ctx.fillRect(
              -hw + ancho * 0.08,
              -hh + alto * 0.3,
              ancho * 0.84,
              alto * 0.4,
            );
        
            //luneta trasera
            ctx.fillStyle = "#b8dff5";
            ctx.fillRect(-hw + ancho * 0.14, lunetaY, ancho * 0.72, alto * 0.08);
        
            ctx.restore();
        


}       

 colisiona(otroAuto) {
      return (
        this.x < otroAuto.x + otroAuto.ancho && // mi lado izq < su lado der
        this.x + this.ancho > otroAuto.x && // mi lado der  > su lado izq
        this.y < otroAuto.y + otroAuto.alto && // mi techo     < su piso
        this.y + this.alto > otroAuto.y // mi piso      > su techo
         );
  } 
}

class AutoJugador extends Auto {
    constructor(){
        super(canvas.width / 2 - 25, canvas.height -100, 50, 80, "green")
        this.control = new Control
        ();
        this.velocidad = 0;
        this.aceleracion = 0.2;
        this.velMax = 4;
        this.friccion = 0.05;
    }

    mover(){
        this.#aplicarFisica();
    }

    #aplicarFisica(){
        //if (this.controls.forward) this.velocidad += this.velocidad;
        //if (this.controls.reserve) this.velocidad -= this.velocidad;

        if (this.control.forward) this.velocidad += this.aceleracion;
        if (this.control.reverse) this.velocidad -= this.aceleracion;
       
        if (this.velocidad > this.velMax) this.velocidad = this.velMax;
        if (this.velocidad < - this.velMax) this.velocidad = - this.velMax / 2;
       
        if (this.velocidad > 0) this.velocidad -= this.friccion;
        if (this.velocidad < 0) this.velocidad += this.friccion;

        if(Math.abs(this.velocidad) < this.friccion) this.velocidad = 0;

        this.y -= this.velocidad;
        const velLateral = 5;

        if (this.control.Left && this.x  > 0) this.x -= velLateral; 
        if (this.control.Right && this.x + this.ancho < canvas.width)
            this.x +=velLateral;

        const anguloObjetivo = this.control.Left 
        ? -0.25 
        : this.control.Right 
        ? 0.25 
        : 0;
        this.angulo += (anguloObjetivo - this.angulo)*0.15;

        this.y = Math.max(0, Math.min(canvas.height - this.alto, this.y));
        
    }
}
class AutoEnemigo extends Auto{
    constructor() {
        const ancho = 58;
        const x = Math.random()* (canvas.width - ancho);
        const colores = ["red","blue", "cyan", "orange", "yellow", "purple", "darkblue" ];
        const color = colores[Math.floor(Math.random() * colores.length)];
        super(
            x, -90, ancho, 80, color
        );
        this.mirandoAbajo = true;
        this.velocidad = 3 + Math.random() * 3;
    }
    

        mover() {
            this.y += this.velocidad;
}
        salio() {
             return this.y > canvas.height;

    }
}


class Juego{
    constructor(){
        this.jugador = new AutoJugador();
        this.enemigos = [];
        this.activo = true;
        this.punto = 0;
        this.frameCount = 0;
    }
    get intervaloSpawn(){
        return Math.max(30,60 - this.punto);
    }
    _spawnEnemigo(){
        if (this.frameCount % this.intervaloSpawn === 0 ){
            this.enemigos.push(new AutoEnemigo())};
    }


_dibujarFondo() {
    ctx.fillStyle = "#696969"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#08065c";
    ctx.setLineDash([25, 20]);
    ctx.lineWidth = 3;
    [canvas.width / 3, (canvas.width / 3) * 2].forEach((lineX) => {
    ctx.beginPath();
    ctx.moveTo(lineX, 0);
    ctx.lineTo(lineX, canvas.height);
    ctx.stroke();
});
    ctx.setLineDash([]);

    }

    _gameOver() {
        ctx.fillStyle = "#e46"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.textAlign = "center"

        ctx.fillStyle = "#f0a500"
        ctx.font = "bold 26px Arial"
        ctx.fillText ("GAME OVER", canvas.width / 2, canvas.height / 2 - 50);
        
        ctx.fillStyle = "#f0a500"
        ctx.font = "bold 26px Arial"
        ctx.fillText(
            `Puntaje: ${this.punto}`,
            canvas.width / 2,
            canvas.height / 2);
        ctx.font = "18px Arial";
        ctx.fillText(
            "Presiona ENTER para reiniciar",
            canvas.width / 2,
            canvas.height / 2 + 50
);
    }


update() {
    if(!this.activo) {
        this._gameOver();
        return;
    }

    this.frameCount++;
    this._dibujarFondo();
    this.jugador.mover();
    this.jugador.dibujar();
    this._spawnEnemigo();
    this.enemigos = this.enemigos.filter(enemigo => {
        enemigo.mover();
        enemigo.dibujar();
        if (this.jugador.colisiona(enemigo)) {
            this.activo = false;
        }
        return !enemigo.salio();
    });
    if (this.frameCount % 60 === 0) { 
        this.punto++;
        domPuntaje.textContent = this.punto;
    }
}
}

let game = new Juego();

function gameLoop() {
    game.update();
    requestAnimationFrame(gameLoop);
}

window.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !game.activo) {
        game = new Juego();
        domPuntaje.textContent = "0";
    }
});

gameLoop();