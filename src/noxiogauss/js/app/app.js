"use strict";
/* global main */
/* global Gauss */

/* Define Main Class */
function Main() {
  this.gauss = new Gauss();       // Handles animated HTML5 background
};

Main.prototype.init = function() {
  this.gauss.init();
};

/* Starts the Engine */
var main = new Main();
main.init();