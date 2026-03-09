let palette;
let colors=[];

function preload(){
    palette = loadJSON("colors.json");
}

function setup(){

    createCanvas(windowWidth,windowHeight);

    colors = palette.colors;

    colorMode(HSB);

    background(0);
}

function draw(){

    let hueValue = map(mouseX,0,width,0,360);

    let clr = color(
        hueValue,
        80,
        100,
        0.7
    );

    fill(clr);
    noStroke();

    ellipse(mouseX,mouseY,40,40);

}

function mousePressed(){

    let randomColor = random(colors);

    fill(randomColor);

    ellipse(mouseX,mouseY,80,80);

}