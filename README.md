# NoxioAsset

**Asset Conversion and Map Editor Tools for Noxio Game**

## Overview

NoxioAsset provides the toolchain for creating, editing, and compiling game assets for the Noxio multiplayer game platform. This includes map editors, asset converters, and graphics processing utilities.

## Credits

**Original Creator:** [InfernoPlus](https://github.com/InfernoPlus)

This is a community-maintained fork of the original Noxio asset tools. All credit for the original implementation goes to InfernoPlus. This fork is maintained by the community to continue development and support.

## Components

### 1. **Noxio Mapper**
Visual map editor for creating custom game maps.

- Create and edit 3D game maps
- Place objects, spawn points, and boundaries
- Configure map metadata (name, description, game modes)
- Export compiled map files for deployment

### 2. **Noxio Asset Converter**
Converts raw assets into game-ready formats.

- Compile textures and models
- Optimize assets for web delivery
- Package assets for server deployment
- Validate asset integrity

### 3. **Noxio Gauss**
Graphics processing tool for image optimization.

- Gaussian blur effects
- Image compression and optimization
- Texture generation
- Batch processing support

## Tech Stack

- **Language:** Java
- **Build Tool:** Apache Ant
- **IDE:** NetBeans (project files included)

## Project Structure

```
src/
├── noxioassetconverter/  # Asset conversion tool
├── noxiomapper/          # Map editor
└── noxiogauss/           # Graphics processing tool

build.xml                 # Ant build configuration
noxiomapper.zip          # Standalone map editor package
```

## Setup

### Prerequisites

- Java 8+ JDK
- Apache Ant 1.9+
- (Optional) NetBeans IDE for development

### Build

Using Ant:
```bash
ant clean
ant compile
ant jar
```

Using NetBeans:
- Open project in NetBeans
- Build → Clean and Build Project

## Usage

### Map Editor

```bash
# Extract the standalone editor
unzip noxiomapper.zip

# Run the map editor
cd noxiomapper
java -jar noxiomapper.jar
```

**Creating a Map:**
1. Launch the map editor
2. Use tools to design your map layout
3. Add spawn points, objectives, and boundaries
4. Save and compile the map
5. Deploy compiled map to game server's asset directory

### Asset Converter

```bash
# Convert assets for deployment
java -jar noxioassetconverter.jar --input <source_dir> --output <compiled_dir>
```

**Supported Asset Types:**
- 3D models (.obj, .fbx)
- Textures (.png, .jpg)
- Sound files (.mp3, .ogg)
- Map files (.nxmap)

### Graphics Tool

```bash
# Process images with gaussian blur
java -jar noxiogauss.jar --input image.png --output blurred.png --radius 5
```

## Asset Deployment

After compiling assets:

1. Copy compiled assets to game server's asset directory:
   ```
   /home/.noxio/maps/
   /home/.noxio/textures/
   /home/.noxio/sounds/
   ```

2. Restart the game server to load new assets

3. Assets will be automatically served to clients

## Map File Format

Compiled maps use the `.nxmap` format:
- Binary format optimized for fast loading
- Includes geometry, textures, and metadata
- Supports versioning for backward compatibility

## Development

### Adding New Asset Types

1. Implement converter in `noxioassetconverter/`
2. Add file type handlers
3. Update build configuration
4. Test conversion pipeline
5. Document new asset type

### Modifying the Map Editor

1. Edit GUI components in `noxiomapper/`
2. Update map serialization if needed
3. Test with existing maps for compatibility
4. Rebuild and package

## Contributing

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make your changes
3. Test asset conversion/editing
4. Ensure backward compatibility with existing assets
5. Create a pull request to `main`

## Common Issues

**Map Editor won't launch:**
- Ensure Java 8+ is installed
- Check `java -version`
- Try running with `java -jar noxiomapper.jar` in terminal to see error messages

**Assets not appearing in game:**
- Verify compiled assets are in correct directory
- Check file permissions
- Restart game server after adding assets
- Check server logs for asset loading errors

## License

[Your License Here]

## Related Repositories

- [NoxioAuth](../NoxioAuth) - Authentication and hub server
- [NoxioGame](../NoxioGame) - Game server
