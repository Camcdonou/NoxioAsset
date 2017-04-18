"use strict";
/* global main */

/* Class that reads, parses, and writes map files for Noxio Mapper */
function File() {
  
}

File.prototype.open = function(e) {
  var file = e.target.files[0];
  var tmp = this; // Fucking javascript ugh...
  if (!file) {
    return;
  }
  this.file = undefined;
  var reader = new FileReader();
  reader.onload = function(e) {
    var r = e.target.result;
		tmp.file = r;
  };
  reader.readAsText(file);
  
  //Wait until map is fully loaded then parse...
  var opened = function() {
    if(tmp.file === undefined) {
      setTimeout(function() { opened(); }, 500);
    }
    else {
      //GOTCHA!
      tmp.parse(tmp.file);
    }
  };

  opened();
};

File.prototype.parse = function(raw) {
  var map = {};
  
  try {
    var fields = raw.replace(/[\n\r]/g, "").split("\|");

    /* Field#0 - Info */
    var info = fields[0].split(";");
    map.name = info[0];
    map.description = info[1];
    map.gametypes = [];
    var gts = info[2].split(",");
    for(var i=0;i<gts.length;i++) { 
      map.gametypes.push(gts[i]);
    }

    /* Field#1 - Tile Set */
    var ts = fields[1].split(";");
    map.tileSet = [];
    for(var i=0;i<ts.length;i++) {
      var t = ts[i].split(",");
      map.tileSet.push({model: t[0], material: t[1]});
    }

    /* Field#2 - Map Bounds */
    var bnds = fields[2].split(",");
    map.bounds = [];
    for(var i=0;i<bnds.length;i++) {
      map.bounds[i] = parseInt(bnds[i]);
    }

    /* Field#3 - Map Data */
    var m = fields[3].split(",");
    var k = 0;
    map.map = [];
    for(var i=0;i<map.bounds[1];i++) { //Fill 2D arary because javascript reasons
      map.map.push([]);
    }
    for(var i=0;i<map.bounds[1];i++) {
      for(var j=0;j<map.bounds[0];j++) {
       map.map[map.bounds[1]-i-1][j] = parseInt(m[k++]); //Read map y backwards because GL renders from bottom not top
      }
    }

    /* Field#4 - Collision Data */
    var c = fields[4].split(",");
    k = 0;
    map.collision = [];
    for(var i=0;i<map.bounds[1];i++) { //Fill 2D arary because javascript reasons
      map.collision.push([]);
    }
    for(var i=0;i<map.bounds[1];i++) {
      for(var j=0;j<map.bounds[0];j++) {
       map.collision[map.bounds[1]-i-1][j] = parseInt(c[k++]); //Read map y backwards because GL renders from bottom not top
      }
    }
  }
  catch(ex) {
    /* main.menu.file.error(ex); */
    return;
  }
  
  main.load(map);
};