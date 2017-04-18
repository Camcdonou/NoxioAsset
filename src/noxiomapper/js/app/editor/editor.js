"use strict";
/* global main */
/* global util */

/* Define NoxioEditor Class */
function NoxioEditor(map) {  
  this.window = document.getElementById("canvas");
  this.container = document.getElementById("canvas-container");
  
  this.asset = new Asset();         // Raw data for models, animations, textures, shaders, sounds, etc, etc, etc...
  this.display = new Display(this); // Game rendering and general WebGL stuff
  this.input = new Input(this);     // Input handling
  
  this.loadMap(map);
  
  this.hover = undefined;                   // Tile the mouse is over, if any.
  this.cameraScrollPoint = undefined;       // Point of camera scrolling
  this.cameraLastScrollPoint = undefined;   // Previuos point of camera scrolling
  this.cameraOriginScrollPoint = undefined; // Origin point of camera scrolling
  
  this.requestAnimFrameFunc = (function() {
    return window.requestAnimationFrame || 
           window.webkitRequestAnimationFrame ||
           window.mozRequestAnimationFrame ||
           window.oRequestAnimationFrame ||
           window.msRequestAnimationFrame ||
           function(callback) { window.setTimeout(callback, 33); }; /* @FIXME warn for this? */
  })();
  
  this.cancelAnimFrameFunc = (function() {
    return window.cancelAnimationFrame          ||
           window.webkitCancelRequestAnimationFrame    ||
           window.mozCancelRequestAnimationFrame       ||
           window.oCancelRequestAnimationFrame     ||
           window.msCancelRequestAnimationFrame        ||
           clearTimeout;
  })();
  
  this.nextFrame = this.requestAnimFrameFunc.call(window, function() { main.editor.draw(); }); // Javascript 🙄
};

NoxioEditor.prototype.loadMap = function(map) {
  this.map = new Map(this.display, map);
};

NoxioEditor.prototype.step = function() {
  var mpos = this.input.mouse.pos;
  var kbimp = this.input.keyboard.popInputs();
  var mmov = this.input.mouse.popMovement();
  
  /* Mouse Selection */
  var near = util.matrix.unprojection(this.window, this.display.camera, mpos, 0.0);
  var far = util.matrix.unprojection(this.window, this.display.camera, mpos, 1.0); /* @FIXME doing 2 unprojects is inefficent. Maybe calc camera center? */
  var floorPlane = {a: {x: 0.0, y: 0.0, z: 0.0}, b: {x: 1.0, y: 0.0, z: 0.0}, c: {x: 0.0, y: 1.0, z: 0.0}, n: {x: 0.0, y: 0.0, z: 1.0}};
  var result = util.intersection.linePlane({a: near, b: far}, floorPlane);
  if(!result) { this.hover = undefined; } // Missed the floor plane.
  else {
    this.hover = {x: parseInt(Math.floor(result.intersection.x+0.5)), y: parseInt(Math.floor(result.intersection.y+0.5))}; // Tiles are centered so we offset
  }
  
  /* Camera */
  if(this.input.mouse.mmb && result) {                                                                // Position
    if(!this.cameraScrollPoint) {
      this.cameraScrollPoint = result.intersection;
      this.cameraOriginScrollPoint = result.intersection;
    }
    else if(this.cameraLastScrollPoint) {
      var dist = util.vec3.subtract(this.cameraScrollPoint, this.cameraLastScrollPoint);
      this.display.camera.addPos(dist);
    }
    this.cameraLastScrollPoint = this.cameraScrollPoint;
    this.cameraScrollPoint = result.intersection;
  }
  else {
    this.cameraScrollPoint = undefined;
    this.cameraLastScrollPoint = undefined;
    this.cameraOriginScrollPoint = undefined;
  }
  if(this.input.keyboard.keys[37]) { this.display.camera.addRot({x: 0.0, y: 0.0, z: 0.01}); }        // Left
  if(this.input.keyboard.keys[39]) { this.display.camera.addRot({x: 0.0, y: 0.0, z: -0.01}); }       // Right
  if(this.input.keyboard.keys[38]) { this.display.camera.addRot({x: 0.01, y: 0.0, z: 0.0}); }        // Up
  if(this.input.keyboard.keys[40]) { this.display.camera.addRot({x: -0.01, y: 0.0, z: 0.0}); }       // Down
  this.display.camera.setZoom(mmov.s);                                                               // Zoom
  
  /* Keyboard */
  
};

NoxioEditor.prototype.draw = function() {
  this.step();                                                                                 // Handle user inputs
  this.display.draw();                                                                         // Draw game
  this.nextFrame = this.requestAnimFrameFunc.call(window, function() { main.editor.draw(); }); // Javascript 🙄
};

NoxioEditor.prototype.destroy = function() {
  this.cancelAnimFrameFunc.call(window, this.nextFrame);
  this.asset.destroy();
  this.display.destroy();
};