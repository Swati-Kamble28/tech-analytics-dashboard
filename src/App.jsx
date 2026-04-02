import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  CssBaseline,
  Grid,
  Stack,
  ThemeProvider,
  Typography,
  createTheme
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import DownloadIcon from '@mui/icons-material/Download';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import SummaryCard from './components/SummaryCard';
import RevenueChart from './components/RevenueChart';
import SystemsPieChart from './components/SystemsPieChart';
import TeamTable from './components/TeamTable';
import ActivityFeed from './components/ActivityFeed';
import {
  activityFeed,
  monthlyPerformance,
  summaryCards,
  systemHealth,
  teamMetrics
} from './data/mockData';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: { main: '#2563eb' },
          secondary: { main: '#14b8a6' },
          background: {
            default: darkMode ? '#0f172a' : '#f8fafc',
            paper: darkMode ? '#111827' : '#ffffff'
          },
          success: { main: '#16a34a' },
          text: {
            primary: darkMode ? '#e5e7eb' : '#0f172a',
            secondary: darkMode ? '#94a3b8' : '#64748b'
          }
        },
        shape: { borderRadius: 12 },
        typography: {
          fontFamily: 'Inter, Arial, sans-serif',
          h4: {
            fontWeight: 700,
            letterSpacing: '-0.02em'
          },
          h6: {
            fontWeight: 600
          }
        },
        components: {
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: 24,
                boxShadow: darkMode
                  ? '0 10px 30px rgba(2, 6, 23, 0.35)'
                  : '0 10px 30px rgba(15, 23, 42, 0.08)'
              }
            }
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: 'none',
                borderRadius: 12,
                fontWeight: 600
              }
            }
          },
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                borderRadius: 12
              }
            }
          }
        }
      }),
    [darkMode]
  );

  const filteredRows = useMemo(() => {
    return teamMetrics.filter((row) => {
      const matchesSearch = `${row.team} ${row.lead}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesRegion = region === 'All' || row.region === region;
      return matchesSearch && matchesRegion;
    });
  }, [search, region]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Sidebar />

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Topbar darkMode={darkMode} setDarkMode={setDarkMode} />

          <Box sx={{ p: { xs: 2, md: 3.5 } }}>
            <Box
              sx={{
                mb: 3,
                px: { xs: 0.5, md: 0.5 }
              }}
            >
              <Stack
                direction={{ xs: 'column', lg: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', lg: 'center' }}
                spacing={2}
              >
                <Box>
                  <Typography variant="h4" sx={{ mb: 0.8 }}>
                    Tech Analytics Dashboard
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 1.2 }}>
                    Monitor business KPIs, system health, and team performance in one place.
                  </Typography>

                  <Chip
                    label="Live data synced 2 minutes ago"
                    color="success"
                    size="small"
                    variant={darkMode ? 'filled' : 'outlined'}
                    sx={{ fontWeight: 600 }}
                  />
                </Box>

                <Stack direction="row" spacing={1.5} flexWrap="wrap">
                  <Button variant="outlined" startIcon={<DownloadIcon />}>
                    Export
                  </Button>
                  <Button variant="contained" startIcon={<RefreshIcon />}>
                    Refresh
                  </Button>
                </Stack>
              </Stack>
            </Box>

            <Grid container spacing={2.5} sx={{ mb: 1.5 }}>
              {summaryCards.map((card) => (
                <Grid item xs={12} sm={6} xl={3} key={card.title}>
                  <SummaryCard {...card} />
                </Grid>
              ))}
            </Grid>

            <Grid container spacing={2.5} sx={{ mb: 1.5 }}>
              <Grid item xs={12} xl={8}>
                <RevenueChart data={monthlyPerformance} />
              </Grid>
              <Grid item xs={12} md={6} xl={4}>
                <SystemsPieChart data={systemHealth} />
              </Grid>
            </Grid>

            <Grid container spacing={2.5}>
              <Grid item xs={12} xl={8}>
                <TeamTable
                  rows={filteredRows}
                  search={search}
                  setSearch={setSearch}
                  region={region}
                  setRegion={setRegion}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={4}>
                <ActivityFeed items={activityFeed} />
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
