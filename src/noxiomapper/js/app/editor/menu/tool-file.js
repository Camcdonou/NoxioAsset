"use strict";
/* global main */

function ToolFile(menu) {
  this.menu = menu;
  
  this.element = document.getElementById("tool-file");
}

ToolFile.prototype.show = function() {
  if(!main.editor) { this.element.innerHTML += "<div class='tool-header'>Error!</div>"; }
  main.editor.tool = undefined;
  main.editor.settings.cursor = 1;
  main.editor.selection = undefined;
  
  this.menu.hideAll();
  this.element.style.display = "block";
};

ToolFile.prototype.hide = function() {
  this.element.style.display = "none";
};