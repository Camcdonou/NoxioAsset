"use strict";
/* global main */

function ToolFile(menu) {
  this.menu = menu;
  
  this.element = document.getElementById("tool-file");
}

ToolFile.prototype.show = function() {
  this.menu.hideAll();
  this.element.style.display = "block";
};

ToolFile.prototype.hide = function() {
  this.element.style.display = "none";
};