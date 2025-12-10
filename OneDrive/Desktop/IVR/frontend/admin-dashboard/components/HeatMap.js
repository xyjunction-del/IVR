import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';

export default function HeatMap() {
  const [mapError, setMapError] = useState(false);

  // Placeholder for heat map (requires react-map-gl setup)
  return (
    <Box
      sx={{
        height: 400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f5f5f5',
        borderRadius: 1,
      }}
    >
      <Typography color="text.secondary">
        Map visualization will appear here
        <br />
        (Requires Mapbox token configuration)
      </Typography>
    </Box>
  );
}
