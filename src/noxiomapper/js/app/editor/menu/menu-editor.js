"use strict";
/* global main */

function MenuEditor() {
  this.element = document.getElementById("editor");
}

MenuEditor.prototype.show = function() {
  main.menu.hideAll();
  this.element.style.display = "block";
};

MenuEditor.prototype.hide = function() {
  this.element.style.display = "none";
};