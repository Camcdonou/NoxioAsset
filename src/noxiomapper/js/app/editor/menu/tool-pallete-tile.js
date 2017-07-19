"use strict";
/* global main */

function ToolPalleteTile(menu) {
  this.menu = menu;
  
  this.element = document.getElementById("tool-pallete-tile");
  
  this.block = document.getElementById("tool-pallete-tile-block");
}

ToolPalleteTile.prototype.update = function() {
  alert("stub2");
};

ToolPalleteTile.prototype.show = function() {
  if(!main.editor) { this.element.innerHTML += "<div class='tool-header'>Error!</div>"; }
  main.editor.tool = undefined;
  main.editor.settings.cursor = 0;
  main.editor.selection = undefined;
  
  var pal = main.editor.map.pallete;
  this.block.value = "undefined,undefined\n";
  for(var i=1;i<pal.length;i++) {
    this.block.value += pal[i].model.name + "," + pal[i].material.name + ";\n";
  }
  
  this.menu.hideAll();
  this.element.style.display = "block";
};

ToolPalleteTile.prototype.hide = function() {
  this.element.style.display = "none";
};