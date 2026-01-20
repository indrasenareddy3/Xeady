import React, { useRef } from 'react';
import Map, { Layer, Source } from 'react-map-gl';

import NavigationIcon from 'src/assets/data/location-pin.png';

const accessToken =
  'pk.eyJ1Ijoia3VtYXJzYW5qZWV2ZHV0dCIsImEiOiJjbGQ4aTJjYjgwcDIzM3FwYjU0a3ZvaTk5In0.mPZrYwIN2FKvpG3H97EPZg';

export default function MapMarkersPopups() {
  const userMapRef = useRef();

  const TEMP_GEOJSON = {
    features: [
      {
        type: 'Feature',
        properties: {
          title: 'Xeady Technology Inc',
          description: '304 S.Jones Blvd #4449 Las Vegas, NV 89107',
        },
        geometry: {
          coordinates: [-115.3398102, 36.1248871],
          type: 'Point',
        },
      },
    ],
    type: 'FeatureCollection',
  };

  return (
    <Map
      ref={userMapRef}
      onLoad={(event) => {
        userMapRef.current = event.target;

        // Load the custom icon
        event.target.loadImage(NavigationIcon, (error, image) => {
          if (error) throw error;
          event.target.addImage('map-pin', image);
        });

        // Fly to the coordinates once the map is loaded
        event.target.flyTo({
          center: [-115.3398102, 36.1248871],
          essential: true,
          duration: 800,
          zoom: 2,
        });
      }}
      mapboxAccessToken={accessToken}
      initialViewState={{
        longitude: 0,
        latitude: 0,
        zoom: 1,
      }}
      mapLib={import('mapbox-gl')}
      mapStyle="mapbox://styles/mapbox/streets-v11?optimize=true"
      onRender={(e) => e.target.resize()}
      style={{ width: '100%', height: 500, borderRadius: 10 }}
    >
      <Source id="my-data" type="geojson" data={TEMP_GEOJSON}>
        <Layer
          id="route-symbol"
          type="symbol"
          source="my-data"
          layout={{
            'icon-image': 'map-pin',
            'icon-size': 0.05,
          }}
        />
      </Source>
    </Map>
  );
}
