import React from 'react';
import { Box, Card, CardContent, Chip, Typography } from '@mui/material';
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

const colors = ['#22c55e', '#f59e0b', '#ef4444'];

export default function SystemsPieChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 2,
            gap: 2,
            flexWrap: 'wrap'
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={800} sx={{ mb: 0.5 }}>
              System Health Overview
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Snapshot of reporting pipeline stability and monitoring status
            </Typography>
          </Box>

          <Chip
            label="Infrastructure stable"
            size="small"
            color="success"
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={102}
              paddingAngle={4}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid rgba(148, 163, 184, 0.18)',
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.10)'
              }}
            />

            <Legend wrapperStyle={{ fontSize: 13 }} />

            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fontSize: '14px', fill: '#64748b', fontWeight: 600 }}
            >
              Total Systems
            </text>
            <text
              x="50%"
              y="56%"
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fontSize: '22px', fill: '#0f172a', fontWeight: 800 }}
            >
              {total}
            </text>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
