import React from 'react';
import { Paper, Typography, Box, Icon } from '@mui/material';

export default function StatCard({ title, value, icon, color }) {
  return (
    <Paper
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderLeft: `4px solid ${color}`,
      }}
    >
      <Box>
        <Typography color="text.secondary" variant="body2">
          {title}
        </Typography>
        <Typography variant="h4" sx={{ mt: 1 }}>
          {value}
        </Typography>
      </Box>
      <Icon sx={{ fontSize: 40, color, opacity: 0.3 }}>{icon}</Icon>
    </Paper>
  );
}
