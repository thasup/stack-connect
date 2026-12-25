'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';

import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TimelapseIcon from '@mui/icons-material/Timelapse';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';

const items = [
  {
    icon: <AutoAwesomeIcon />,
    title: 'AI-Enhanced Collaboration',
    description:
      'Leverage cutting-edge AI to spark fresh ideas, generate dynamic challenges, and adapt each game session to your group’s unique vibe. No two rounds ever feel the same.',
  },
  {
    icon: <TimelapseIcon />,
    title: 'Real-Time Dashboard',
    description:
      'Stay on top of active sessions, player stats, and game progress at a glance. Instantly see which games are trending, how long sessions last, and where your community is most engaged.',
  },
  {
    icon: <AllInclusiveIcon />,
    title: 'Endless Expandability',
    description:
      'Evolves with your creativity, enabling new games and activities to enhance the platform. Each module integrates smoothly, offering limitless possibilities in one place.',
  },
];

export default function Features() {
  return (
    <Container id="features" sx={{ py: { xs: 8, sm: 16 } }}>
      <Box sx={{ width: { sm: '100%', md: '60%' } }}>
        <Typography
          component="h2"
          variant="h4"
          gutterBottom
          sx={{ color: 'text.primary' }}
        >
          Why Choose Stack Connect
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: 'text.secondary', mb: { xs: 2, sm: 4 } }}
        >
          Unlock endless possibilities with Stack Connect
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {items.map(({ icon, title, description }) => (
          <Grid size={{ xs: 12, md: 4 }} key={title}>
            <Card
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                p: 3,
                height: '100%',
                color: 'text.secondary',
              }}
            >
              {icon}
              <Typography component="h3" variant="h6" sx={{ color: 'text.primary' }}>
                {title}
              </Typography>
              <Typography variant="body2">{description}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
