import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';

const complaints = [
  {
    id: 'CS000001',
    category: 'Road',
    location: 'MG Road, Bangalore',
    status: 'Pending',
    priority: 'High',
    date: '2025-12-10',
  },
  {
    id: 'CS000002',
    category: 'Water',
    location: 'Jayanagar, Bangalore',
    status: 'In Progress',
    priority: 'Medium',
    date: '2025-12-10',
  },
  {
    id: 'CS000003',
    category: 'Electricity',
    location: 'Indiranagar, Bangalore',
    status: 'Resolved',
    priority: 'Low',
    date: '2025-12-09',
  },
  {
    id: 'CS000004',
    category: 'Garbage',
    location: 'Koramangala, Bangalore',
    status: 'Pending',
    priority: 'High',
    date: '2025-12-09',
  },
  {
    id: 'CS000005',
    category: 'Street Light',
    location: 'Whitefield, Bangalore',
    status: 'In Progress',
    priority: 'Medium',
    date: '2025-12-08',
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'Pending':
      return 'warning';
    case 'In Progress':
      return 'info';
    case 'Resolved':
      return 'success';
    default:
      return 'default';
  }
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case 'High':
      return 'error';
    case 'Medium':
      return 'warning';
    case 'Low':
      return 'success';
    default:
      return 'default';
  }
};

export default function RecentComplaints() {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {complaints.map((complaint) => (
            <TableRow key={complaint.id} hover>
              <TableCell>{complaint.id}</TableCell>
              <TableCell>{complaint.category}</TableCell>
              <TableCell>{complaint.location}</TableCell>
              <TableCell>
                <Chip
                  label={complaint.status}
                  color={getStatusColor(complaint.status)}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Chip
                  label={complaint.priority}
                  color={getPriorityColor(complaint.priority)}
                  size="small"
                  variant="outlined"
                />
              </TableCell>
              <TableCell>{complaint.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
