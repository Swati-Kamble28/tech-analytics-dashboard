import React from 'react';
import { AppBar, Avatar, Box, IconButton, InputBase, Toolbar, Typography, alpha } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';

export default function Topbar({ darkMode, setDarkMode }) {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: 'transparent',
        color: 'text.primary',
        borderBottom: '1px solid rgba(148, 163, 184, 0.12)'
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 3 } }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>
            Tech Analytics Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Executive reporting for engineering, finance, and operations
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            borderRadius: 999,
            px: 1.5,
            py: 0.5,
            mr: 1,
            backgroundColor: alpha(theme.palette.text.primary, 0.05),
            width: { xs: 180, sm: 260 }
          })}
        >
          <SearchRoundedIcon fontSize="small" />
          <InputBase placeholder="Search teams, metrics..." sx={{ ml: 1, width: '100%' }} />
        </Box>

        <IconButton onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
        </IconButton>
        <IconButton>
          <NotificationsNoneRoundedIcon />
        </IconButton>
        <Avatar sx={{ width: 36, height: 36, ml: 1 }}>S</Avatar>
      </Toolbar>
    </AppBar>
  );
}
