"use strict";
/* global main */

function ToolProperties(menu) {
  this.menu = menu;
  
  this.element = document.getElementById("tool-properties");
}

ToolProperties.prototype.show = function() {
  this.menu.hideAll();
  this.element.style.display = "block";
};

ToolProperties.prototype.hide = function() {
  this.element.style.display = "none";
};