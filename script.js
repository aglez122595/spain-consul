// --- 1. Lógica de los Corazones Flotantes ---
const contenedor = document.getElementById('corazones-fondo');
const emojis = ['💖', '💕', '🌸', '✨', '💗'];

function crearCorazon() {
  const corazon = document.createElement('div');
  corazon.classList.add('corazon-flotante');
  
  corazon.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  corazon.style.left = Math.random() * 100 + 'vw';
  const tamaño = Math.random() * 20 + 15; 
  corazon.style.fontSize = tamaño + 'px';
  const duracion = Math.random() * 6 + 6;
  corazon.style.animationDuration = duracion + 's';
  corazon.style.animationDelay = Math.random() * 2 + 's';

  contenedor.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, duracion * 1000);
}
setInterval(crearCorazon, 600);

// --- 2. Lógica de los Confetis (Estilo Premium) ---
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");

// Configuración del canvas para que cubra toda la pantalla
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none"; // No bloquea los clics
canvas.style.zIndex = "20"; // Por encima de la foto y el texto

let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

// Colores pastel y alegres para la ocasión
const coloresConfeti = ["#ff69b4", "#ffb6c1", "#ffd700", "#ffffff", "#87ceeb", "#dda0dd"];
const confetis = [];
const cantidadConfeti = 80; // Puedes subir este número si quieres más

class Confeti {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height - height; // Empiezan por encima de la pantalla
    this.size = Math.random() * 8 + 5;
    this.color = coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)];
    this.speedY = Math.random() * 2 + 1.5; // Velocidad de caída
    this.speedX = Math.random() * 2 - 1; // Balanceo lateral
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 2 - 1;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;

    // Si sale de la pantalla por abajo, vuelve a empezar arriba
    if (this.y > height) {
      this.y = -20;
      this.x = Math.random() * width;
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation * Math.PI / 180);
    ctx.fillStyle = this.color;
    
    // Dibujamos rectángulos para simular el confeti de papel
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
    
    ctx.restore();
  }
}

// Crear la lista de confetis
for (let i = 0; i < cantidadConfeti; i++) {
  confetis.push(new Confeti());
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  confetis.forEach(confeti => {
    confeti.update();
    confeti.draw();
  });
  requestAnimationFrame(animate);
}

animate();

// Ajustar el tamaño si se gira el móvil
window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
});