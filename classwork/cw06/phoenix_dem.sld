<?xml version="1.0" encoding="UTF-8"?>
<StyledLayerDescriptor version="1.0.0"
  xmlns="http://www.opengis.net/sld"
  xmlns:ogc="http://www.opengis.net/ogc"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.opengis.net/sld http://schemas.opengis.net/sld/1.0.0/StyledLayerDescriptor.xsd">
  <NamedLayer>
    <Name>asu_webgis:phoenix_metro_dem_3dep_30m</Name>
    <UserStyle>
      <Title>Phoenix metro elevation</Title>
      <Abstract>Elevation ramp for the 3DEP DEM, 246 to 1427 m; no-data pixels transparent</Abstract>
      <FeatureTypeStyle>
        <Rule>
          <RasterSymbolizer>
            <Opacity>1.0</Opacity>
            <ColorMap type="ramp">
              <ColorMapEntry color="#000000" quantity="-9999" opacity="0" label="no data"/>
              <ColorMapEntry color="#1a9641" quantity="240" label="240 m, valley floor"/>
              <ColorMapEntry color="#a6d96a" quantity="400" label="400 m"/>
              <ColorMapEntry color="#ffffbf" quantity="600" label="600 m"/>
              <ColorMapEntry color="#fdae61" quantity="800" label="800 m"/>
              <ColorMapEntry color="#d7191c" quantity="1100" label="1100 m"/>
              <ColorMapEntry color="#ffffff" quantity="1450" label="1450 m, peaks"/>
            </ColorMap>
          </RasterSymbolizer>
        </Rule>
      </FeatureTypeStyle>
    </UserStyle>
  </NamedLayer>
</StyledLayerDescriptor>
