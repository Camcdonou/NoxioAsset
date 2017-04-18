"use strict";
/* global main */

function ToolTiles(menu) {
  this.menu = menu;
  
  this.element = document.getElementById("tool-tiles");
}

ToolTiles.prototype.show = function() {
  if(main.editor) {
    var pal = main.editor.map.pallete;
    this.element.innerHTML = "";
    this.element.innerHTML += "<div class='tool-header'>Tile Pallete</div>";
    for(var i=0;i<pal.length;i++) {
      this.element.innerHTML += "<div class='tool-button sm'>" + pal[i].model.name + ":" + pal[i].material.name + "</div>";
    }
  }
  else {
    this.element.innerHTML += "<div class='tool-header'>Error!</div>";
  }
  
  this.menu.hideAll();
  this.element.style.display = "block";
};

ToolTiles.prototype.hide = function() {
  this.element.style.display = "none";
};