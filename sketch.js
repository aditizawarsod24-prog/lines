let xyz=0;

function setup() {
createCanvas(400, 400);
background( "rgb(243,122,122)");
strokeWeight(10);
frameRate(20);
}

function draw() {
xyz=xyz+2
point(200, xyz)
    point(100, xyz)
  point(300, xyz)
if(xyz==200){
point (200, xyz)
}
}