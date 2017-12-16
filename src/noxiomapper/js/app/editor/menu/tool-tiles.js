"use strict";
/* global main */

function ToolTiles(menu) {
  this.menu = menu;
  
  this.element = document.getElementById("tool-tiles");
}

ToolTiles.prototype.show = function() {
  if(!main.editor) { this.element.innerHTML += "<div class='tool-header'>Error!</div>"; }
  main.editor.tool = undefined;
  main.editor.settings.cursor = 0;
  this.setTool(0);
  
  var pal = main.editor.map.pallete;
  this.element.innerHTML = "";
  this.element.innerHTML += "<div class='tool-header'>Tile Pallete</div>";
  this.element.innerHTML += "<div class='tool-button sm' onclick='main.menu.editor.tiles.setTool(" + 0 + ");'>" + "NULL" + "</div>";
  for(var i=1;i<pal.length;i++) {
    this.element.innerHTML += "<div class='tool-button sm' onclick='main.menu.editor.tiles.setTool(" + i + ");'>" + pal[i].model.name + ":" + pal[i].material.name + "</div>";
  }
  
  this.menu.hideAll();
  this.element.style.display = "block";
};

ToolTiles.prototype.hide = function() {
  this.element.style.display = "none";
};

ToolTiles.prototype.setTool = function(index) {
  main.editor.tool = new EditorToolTiles(main.editor, index);
};

function EditorToolTiles(editor, index) {
  this.editor = editor;
  this.index = index;
}

EditorToolTiles.prototype.handleMouse = function(mouse, selection) {
  if(mouse.lmb) {
    var tile = {x: parseInt(Math.floor(selection.x)), y: parseInt(Math.floor(selection.y))};
    if(tile.x < 0 || tile.x >= this.editor.map.size.x || tile.y < 0 || tile.y >= this.editor.map.size.y) { return; }
    this.editor.map.data[tile.y][tile.x] = this.index;
  }
  if(mouse.rmb) {
    var tile = {x: parseInt(Math.floor(selection.x)), y: parseInt(Math.floor(selection.y))};
    if(tile.x < 0 || tile.x >= this.editor.map.size.x || tile.y < 0 || tile.y >= this.editor.map.size.y) { return; }
    this.index = this.editor.map.data[tile.y][tile.x];
  }
};

EditorToolTiles.prototype.handleKeyboard = function(keyboard, selection) {
  
};