import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography
} from '@mui/material';

export default function ActivityFeed({ items }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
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
              Activity & System Updates
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Real-time reporting events and data quality updates
            </Typography>
          </Box>

          <Chip
            label="Live feed"
            size="small"
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        {/* Activity List */}
        <Stack spacing={2} divider={<Divider flexItem />}>
          {items.map((item) => (
            <Box
              key={`${item.time}-${item.title}`}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.5
              }}
            >
              {/* Timeline Dot */}
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  mt: '6px',
                  bgcolor: 'primary.main',
                  flexShrink: 0
                }}
              />

              {/* Content */}
              <Box>
                <Typography
                  variant="caption"
                  color="primary.main"
                  fontWeight={700}
                >
                  {item.time}
                </Typography>

                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  sx={{ mt: 0.4 }}
                >
                  {item.title}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {item.detail}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
