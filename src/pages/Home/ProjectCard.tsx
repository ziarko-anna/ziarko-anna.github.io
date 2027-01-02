import { Box, Button, Grid, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { Project } from '../../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Grid size={{ xs: 12, md: 6 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, maxWidth: '90vw' }}>
        <Box
          component="img"
          src={project.cover}
          alt={project.title}
          sx={{
            flex: '0 0 40%',
            maxWidth: '40%',
            minWidth: 0,
            minHeight: 350,
            height: 'auto',
            objectFit: 'contain',
            transition: 'transform 0.4s ease',
            display: 'block',
          }}
        />
        <Box sx={{ flex: '1 1 60%', minWidth: 0 }}>
          <Typography
            variant="h6"
            sx={{ 
              mt: 0,
              lineHeight: 1.1,
              fontWeight: 500,
              fontSize: {
                xs: '1.30rem',
                sm: '2.05rem'
              },
              mb: '25px'
            }}
          >
            {project.title}
          </Typography>
          <Typography sx={{ 
            fontWeight: 500,
            fontSize: {
              xs: '0.85rem',
              sm: '1.05rem'
            },
            textAlign: 'justify',
            mb: '15px'
          }}>
            {project.description}
          </Typography>
          <Button
            component={RouterLink}
            to={`/project/${project.slug}`}
            variant="outlined"
            sx={{
              borderRadius: '10px',
              px: '20px',
              py: '10px',
              mt: '15px',
              border: 'solid 2px',
              transition: 'all 100ms ease',
              '&:hover': {
                transform: 'scale(1.05)'
              },
            }}
          >
            View project
          </Button>
        </Box>
      </Box>
    </Grid>
  )
}
