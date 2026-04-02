import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';

export default function TeamTable({ rows, search, setSearch, region, setRegion }) {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', md: 'center' }}
          sx={{ mb: 2.5 }}
        >
          <Box>
            <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 0.5, flexWrap: 'wrap' }}>
              <Typography variant="h6" fontWeight={800}>
                Team Performance Summary
              </Typography>
              <Chip
                label={`${rows.length} records`}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            </Stack>

            <Typography variant="body2" color="text.secondary">
              Searchable reporting view for engineering performance, uptime, and issue tracking
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <TextField
              size="small"
              placeholder="Search team or lead"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ minWidth: { xs: '100%', sm: 220 } }}
            />

            <Select
              size="small"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="All">All Regions</MenuItem>
              <MenuItem value="Europe">Europe</MenuItem>
              <MenuItem value="Global">Global</MenuItem>
              <MenuItem value="MENA">MENA</MenuItem>
            </Select>
          </Stack>
        </Stack>

        <TableContainer
          sx={{
            border: '1px solid rgba(148, 163, 184, 0.16)',
            borderRadius: 3,
            overflow: 'hidden'
          }}
        >
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: 'rgba(148, 163, 184, 0.08)'
                }}
              >
                <TableCell><strong>Team</strong></TableCell>
                <TableCell><strong>Lead</strong></TableCell>
                <TableCell><strong>Velocity</strong></TableCell>
                <TableCell><strong>Uptime</strong></TableCell>
                <TableCell><strong>Open Issues</strong></TableCell>
                <TableCell><strong>Region</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.length > 0 ? (
                rows.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      '&:last-child td': { borderBottom: 0 }
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600 }}>{row.team}</TableCell>
                    <TableCell>{row.lead}</TableCell>
                    <TableCell>{row.velocity}</TableCell>
                    <TableCell>{row.uptime}%</TableCell>
                    <TableCell>{row.openIssues}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.region}
                        size="small"
                        color={
                          row.region === 'Europe'
                            ? 'primary'
                            : row.region === 'Global'
                            ? 'success'
                            : 'default'
                        }
                        variant="outlined"
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>
                    <Box sx={{ py: 4, textAlign: 'center' }}>
                      <Typography variant="body1" fontWeight={600} sx={{ mb: 0.5 }}>
                        No matching teams found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Try adjusting the search term or selecting a different region.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
