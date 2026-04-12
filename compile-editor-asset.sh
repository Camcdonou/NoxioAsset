echo [-- Compile Assets --]
java -jar /home/inferno/dev/NoxioAsset/dist/NoxioAssetConverter.jar shaders /home/inferno/dev/NoxioAsset/asset/shader/
java -jar /home/inferno/dev/NoxioAsset/dist/NoxioAssetConverter.jar materials /home/inferno/dev/NoxioAsset/asset/material/
java -jar /home/inferno/dev/NoxioAsset/dist/NoxioAssetConverter.jar models /home/inferno/dev/NoxioAsset/asset/model/

echo [-- Copy Assets --]
rm /home/inferno/dev/NoxioAsset/src/noxiomapper/js/app/editor/asset/shader.js
rm /home/inferno/dev/NoxioAsset/src/noxiomapper/js/app/editor/asset/material.js
rm /home/inferno/dev/NoxioAsset/src/noxiomapper/js/app/editor/asset/model.js
rm -r /home/inferno/dev/NoxioAsset/src/noxiomapper/img/game/*
rm -r /home/inferno/dev/NoxioAsset/src/noxiomapper/audio/*
cd /home/inferno/dev/NoxioAsset/asset/texture/
find . -iname '*.png' | cpio -pdm /home/inferno/dev/NoxioAsset/src/noxiomapper/img/game
cd /home/inferno/dev/NoxioAsset/asset/audio/
find . -iname '*.mp3' | cpio -pdm /home/inferno/dev/NoxioAsset/src/noxiomapper/audio
cd /home/inferno/dev/NoxioAsset
cp /home/inferno/dev/NoxioAsset/asset/shader.js /home/inferno/dev/NoxioAsset/src/noxiomapper/js/app/editor/asset/shader.js
cp /home/inferno/dev/NoxioAsset/asset/material.js /home/inferno/dev/NoxioAsset/src/noxiomapper/js/app/editor/asset/material.js
cp /home/inferno/dev/NoxioAsset/asset/model.js /home/inferno/dev/NoxioAsset/src/noxiomapper/js/app/editor/asset/model.js

