import React, { useState } from 'react';
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Chip
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import TableChartRoundedIcon from '@mui/icons-material/TableChartRounded';
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';

const menu = [
  { label: 'Overview', icon: <DashboardRoundedIcon fontSize="small" /> },
  { label: 'Performance', icon: <InsightsRoundedIcon fontSize="small" /> },
  { label: 'Data Quality', icon: <TableChartRoundedIcon fontSize="small" /> },
  { label: 'Incident Tracking', icon: <BugReportRoundedIcon fontSize="small" /> },
  { label: 'Settings', icon: <SettingsRoundedIcon fontSize="small" /> }
];

export default function Sidebar() {
  const [active, setActive] = useState('Overview');

  return (
    <Box
      sx={{
        width: 260,
        minHeight: '100vh',
        borderRight: '1px solid rgba(148, 163, 184, 0.18)',
        background:
          'linear-gradient(180deg, rgba(15,23,42,0.98) 0%, rgba(30,41,59,0.98) 100%)',
        color: '#e2e8f0',
        p: 3,
        display: { xs: 'none', lg: 'block' }
      }}
    >
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={800} letterSpacing={0.3}>
          Tech Analytics
        </Typography>

        <Typography
          variant="body2"
          sx={{ color: 'rgba(226,232,240,0.72)', mt: 0.5 }}
        >
          KPI Reporting System
        </Typography>
      </Box>

      <Chip
        label="Internal Dashboard"
        size="small"
        sx={{
          bgcolor: 'rgba(59,130,246,0.2)',
          color: '#bfdbfe',
          mb: 3,
          fontWeight: 600
        }}
      />

      <List sx={{ p: 0 }}>
        {menu.map((item) => {
          const isActive = active === item.label;

          return (
            <ListItemButton
              key={item.label}
              onClick={() => setActive(item.label)}
              sx={{
                borderRadius: 3,
                mb: 1,
                bgcolor: isActive
                  ? 'rgba(59,130,246,0.20)'
                  : 'transparent',
                color: isActive ? '#bfdbfe' : '#e2e8f0',
                transition: 'all 0.2s ease',

                '&:hover': {
                  bgcolor: 'rgba(59,130,246,0.12)'
                }
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive ? '#60a5fa' : '#93c5fd',
                  minWidth: 36
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: isActive ? 700 : 600
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}
