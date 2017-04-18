"use strict";
/* global main */

function MenuEditor() {
  this.element = document.getElementById("editor");
  
  /* Register all tool menu classes here*/
  var m = [
    {id: "file", obj: new ToolFile(this)},
    {id: "properties", obj: new ToolProperties(this)},
    {id: "tiles", obj: new ToolTiles(this)}
  ];
  
  this.menus = [];
  for(var i=0;i<m.length;i++) {
    this.menus[i] = (m[i].obj);
    this[m[i].id] = m[i].obj;
  }
  
  this.hideAll();
}

MenuEditor.prototype.show = function() {
  main.menu.hideAll();
  this.element.style.display = "block";
};

MenuEditor.prototype.hide = function() {
  this.element.style.display = "none";
};

MenuEditor.prototype.hideAll = function() {
  for(var i=0;i<this.menus.length;i++) {
    this.menus[i].hide();
  }
};