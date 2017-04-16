"use strict";
/* global main */
/* global util */

/* Define NoxioEditor Class */
function NoxioEditor(map) {  
  this.window = document.getElementById("canvas");
  this.container = document.getElementById("canvas-container");
  
  this.asset = new Asset();         // Raw data for models, animations, textures, shaders, sounds, etc, etc, etc...
  this.display = new Display(this); // Game rendering and general WebGL stuff
  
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
  
};

NoxioEditor.prototype.draw = function() {
  this.display.draw();                                                                         // Draw game
  this.nextFrame = this.requestAnimFrameFunc.call(window, function() { main.editor.draw(); }); // Javascript 🙄
};

NoxioEditor.prototype.destroy = function() {
  this.cancelAnimFrameFunc.call(window, this.nextFrame);
  this.asset.destroy();
  this.display.destroy();
};