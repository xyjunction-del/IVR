import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', complaints: 65, resolved: 45 },
  { name: 'Feb', complaints: 78, resolved: 62 },
  { name: 'Mar', complaints: 90, resolved: 75 },
  { name: 'Apr', complaints: 81, resolved: 68 },
  { name: 'May', complaints: 95, resolved: 82 },
  { name: 'Jun', complaints: 110, resolved: 95 },
  { name: 'Jul', complaints: 125, resolved: 108 },
];

export default function ComplaintChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="complaints" stroke="#2196F3" strokeWidth={2} />
        <Line type="monotone" dataKey="resolved" stroke="#4CAF50" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}
