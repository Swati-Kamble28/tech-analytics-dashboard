import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography
} from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';

export default function SummaryCard({ title, value, delta, hint }) {
  const isPositive = delta.includes('+');

  return (
    <Card
      sx={{
        height: '100%',
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 40px rgba(15, 23, 42, 0.12)'
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Title */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          {title}
        </Typography>

        {/* Value */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            mb: 1.5,
            letterSpacing: '-0.02em'
          }}
        >
          {value}
        </Typography>

        {/* Delta Row */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: '50%',
              bgcolor: isPositive
                ? 'rgba(22,163,74,0.12)'
                : 'rgba(239,68,68,0.12)'
            }}
          >
            {isPositive ? (
              <TrendingUpRoundedIcon
                sx={{ fontSize: 18, color: '#16a34a' }}
              />
            ) : (
              <TrendingDownRoundedIcon
                sx={{ fontSize: 18, color: '#ef4444' }}
              />
            )}
          </Box>

          <Typography
            variant="body2"
            fontWeight={700}
            sx={{
              color: isPositive ? '#16a34a' : '#ef4444'
            }}
          >
            {delta}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {hint}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
