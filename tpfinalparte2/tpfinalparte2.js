
let juego;

let imagenes = {};

function preload() {

  imagenes.jugador = loadImage("data/imagenes/jugador.png");
  imagenes.hoja = loadImage("data/imagenes/tarea.png");
  imagenes.cuaderno = loadImage("data/imagenes/libros.png");
  imagenes.celular = loadImage("data/imagenes/celular.png");
  imagenes.mate = loadImage("data/imagenes/mate.png");
  imagenes.fondo = loadImage("data/imagenes/fondo.png");

}

function setup() {

  createCanvas(800, 400);

  imageMode(CENTER);

  juego = new Juego();

}

function draw() {
  juego.actualizar();
  juego.mostrar();
}

function mousePressed() {

  juego.click(mouseX, mouseY);

}

function keyPressed() {

  if (key === "r" || key === "R") {
    juego.reiniciar();
  }

}
