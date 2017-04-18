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
  var mpos = this.input.getMouseActual(); /* mousActual deprecated? @FIXME */
  var kbimp = this.input.keyboard.popInputs();
  var mmov = this.input.mouse.popMovement();
  
  /* Mouse Select */
  
  /* Camera */
  if(this.input.mouse.mmb) { this.display.camera.addPos({x: mmov.x*0.01, y: mmov.y*0.01, z: 0.0}); } // Position
  if(this.input.keyboard.keys[37]) { this.display.camera.addRot({x: 0.0, y: 0.0, z: 0.01}); }        // Left
  if(this.input.keyboard.keys[39]) { this.display.camera.addRot({x: 0.0, y: 0.0, z: -0.01}); }       // Right
  if(this.input.keyboard.keys[38]) { this.display.camera.addRot({x: 0.01, y: 0.0, z: 0.0}); }         //Up
  if(this.input.keyboard.keys[40]) { this.display.camera.addRot({x: -0.01, y: 0.0, z: 0.0}); } //Down
  this.display.camera.setZoom(mouse.s);                                                           
  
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