import mapboxgl from 'mapbox-gl';
import React, { useRef, useState, useEffect } from 'react';

import { Box, Grid, Stack, Container, Typography } from '@mui/material';

function CareerContactView() {
  mapboxgl.accessToken =
    'pk.eyJ1Ijoia3VtYXJzYW5qZWV2ZHV0dCIsImEiOiJjbGQ4aTJjYjgwcDIzM3FwYjU0a3ZvaTk5In0.mPZrYwIN2FKvpG3H97EPZg'; // Replace with your actual access token

  const mapContainer = useRef(null);
  const map = useRef(null);
  const [lng] = useState(76.04773449137109);
  const [lat] = useState(22.219934591982952);
  const [zoom] = useState(10);

  useEffect(() => {
    if (!map.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [lng, lat],
        zoom,
      });
    } else {
      map.current.setCenter([lng, lat]);
      map.current.setZoom(zoom);
    }

    return () => {
      if (map.current) {
        map.current.remove(); // Clean up the map instance on unmount
      }
    };
  }, [lng, lat, zoom]);

  return (
    <Container style={{ marginBottom: '4rem' }}>
      <Grid container>
        <Grid xs={4}>
          <Stack>
            <Typography variant="h2">Our Locations</Typography>
          </Stack>
        </Grid>
        <Grid xs={8}>
          <Box
            ref={mapContainer}
            className="map-container"
            style={{ width: '120%', height: 'calc(90vh - 80px)', overflow: 'hidden' }}
          />
        </Grid>
      </Grid>
    </Container>
  );
}

export default CareerContactView;
