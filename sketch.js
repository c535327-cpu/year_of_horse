let titleImg;
let topRotation = 0;
let bottomRotation = 0;
let mic;
let ampSmoothed = 0;

// Zoopraxiscope
let horseFrames = [];
let currentFrame = 0;
let lastFrameTime = 0;
let frameDelay = 80;

function preload() {
  titleImg = loadImage('assets/mule_title.png');
  
  for (let i = 0; i < 14; i++) {
    let filename = 'assets/mule_' + nf(i, 2) + '.png';
    horseFrames.push(loadImage(filename));
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  //pixelDensity(1);
  angleMode(DEGREES);
  imageMode(CENTER);
  
  mic = new p5.AudioIn();
  mic.start(() => {
    console.log('Mic started!');
  });
}

function draw() {
  background(255, 140, 120);
  
  let level = mic ? mic.getLevel() : 0;
  ampSmoothed = lerp(ampSmoothed, level, 0.15);
  
  let topRotationSpeed = map(ampSmoothed, 0, 0.3, 0, 30, true);
  topRotation += topRotationSpeed;
  
  let bottomRotationSpeed = map(ampSmoothed, 0, 0.5, -0.1, -10, true);
  bottomRotation += bottomRotationSpeed;
  
  // Zoopraxiscope
  if (millis() - lastFrameTime > frameDelay) {
    currentFrame = (currentFrame + 1) % horseFrames.length;
    lastFrameTime = millis();
  }
  
  push();
  translate(width/2, height/2);
  
  // 第一層
  push();
  rotate(bottomRotation);
  blendMode(MULTIPLY);
  image(titleImg, 0, 0);
  blendMode(BLEND);
  pop();
  
  // 第二層
  push();
  rotate(topRotation);
  scale(0.95);
  blendMode(MULTIPLY);
  image(horseFrames[currentFrame], 0, 0);
  blendMode(BLEND);
  pop();
  
  pop();
  
  // 顯示資訊
  fill(0, 200);
  noStroke();
  textSize(10);
  textAlign(LEFT);
  text(`mic level: ${ampSmoothed.toFixed(4)}`, 20, 30);
  text(`top rotation speed: ${topRotationSpeed.toFixed(2)}°/frame`, 20, 45);
  text(`bottom rotation speed: ${bottomRotationSpeed.toFixed(2)}°/frame`, 20, 60);
  text('Make noise to rotate!', 20, 85);
  text('Shin, 2026', 20, height-20);

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}


function touchStarted() {
  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
  }
}
