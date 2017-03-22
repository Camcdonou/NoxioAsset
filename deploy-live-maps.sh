echo [-- Compile Assets --]
rm -r /home/inferno/dev/NoxioAsset/asset/map/min
java -jar /home/inferno/dev/NoxioAsset/dist/NoxioAssetConverter.jar maps /home/inferno/dev/NoxioAsset/asset/map/

echo [-- Copy Assets --]
rm -r /home/inferno/Tomcat/webapps/noxiogame/WEB-INF/classes/map
cp -r /home/inferno/dev/NoxioAsset/asset/map/min /home/inferno/Tomcat/webapps/noxiogame/WEB-INF/classes
mv /home/inferno/Tomcat/webapps/noxiogame/WEB-INF/classes/min /home/inferno/Tomcat/webapps/noxiogame/WEB-INF/classes/map

