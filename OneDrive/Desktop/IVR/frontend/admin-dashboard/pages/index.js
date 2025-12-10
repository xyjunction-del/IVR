import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import StatCard from '../components/StatCard';
import ComplaintChart from '../components/ComplaintChart';
import RecentComplaints from '../components/RecentComplaints';
import HeatMap from '../components/HeatMap';
import PriorityDistribution from '../components/PriorityDistribution';

export default function Dashboard() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        CitySamadhan Admin Dashboard
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Complaints"
            value="1,234"
            icon="assignment"
            color="#2196F3"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending"
            value="456"
            icon="pending"
            color="#FF9800"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="In Progress"
            value="289"
            icon="loop"
            color="#9C27B0"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Resolved"
            value="489"
            icon="check_circle"
            color="#4CAF50"
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Complaint Trends
            </Typography>
            <ComplaintChart />
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Priority Distribution
            </Typography>
            <PriorityDistribution />
          </Paper>
        </Grid>
      </Grid>

      {/* Heat Map */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Complaint Heat Map
            </Typography>
            <HeatMap />
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Complaints */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Complaints
            </Typography>
            <RecentComplaints />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
