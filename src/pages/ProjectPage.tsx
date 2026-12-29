import { Paper, Box, Button, Container, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useLocation, useNavigate, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import type { PortfolioComponent } from '../data/projects.ts'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const project = projects.find((p) => p.slug === slug)

  const handleProjectsClick = () => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: 'projects' } })
      return
    }
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  if (!project) {
    return (
      <Container maxWidth="md" sx={{ py: 12 }}>
        <Typography variant="h5" gutterBottom>
          Project not found.
        </Typography>
        <Button component={RouterLink} to="/" sx={{ mt: 2, color: 'primary.main' }}>
          ← Back to portfolio
        </Button>
      </Container>
    )
  }

  return (
    <Paper component="main" elevation={0} sx={{ maxWidth: '1050px', mx: 'auto', px: '25px', mt: '10px' }}>
      <Button
        onClick={handleProjectsClick}
        sx={{ mb: 4, px: 0, color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: 'transparent' } }}
      >
        <ArrowBackIosNewIcon />
        All Projects
      </Button>

      <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', gap: '15px' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'flex-end', textAlign: 'right' }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              mb: 1,
              maxWidth: 720,
              fontWeight: 700,
              fontSize: { xs: '2.25rem', sm: '4.0rem', md: '5.0rem' },
              lineHeight: 1.12,
              color: 'text.primary',
            }}
          >
            {project.title}
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mb: 6 }}>
            {project.description}
          </Typography>
        </Box>
        {!project.hideCover && (
          <Box
            component="img"
            src={project.cover}
            alt={project.title}
            sx={{
              width: { xs: 0, sm: '50%' },
              minHeight: 350,
              height: 'auto',
              objectFit: 'cover',
              transition: 'transform 0.4s ease',
              display: { xs: 'none', sm: 'block' },
            }}
          />
        )}
      </Box>

      <Stack spacing={{ xs: 2, sm: 4 }}>
        {project.content.map((cmp: PortfolioComponent, idx) => (
          <Box
            key={idx}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column-reverse', sm: 'row' },
              alignItems: { xs: 'center', sm: 'stretch' },
              justifyContent: { xs: 'center', sm: 'space-between' },
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            {cmp.text !== null && cmp.text !== undefined && (
              <Typography
                variant="body1"
                sx={{
                  ...(cmp.header
                    ? { color: 'text.primary', mb: 4, lineHeight: 1.7, fontSize: { xs: '1.8rem', sm: '3.0rem' }, fontWeight: 700 }
                    : { color: 'text.secondary', mb: 4, lineHeight: 1.7, fontSize: { xs: '1.0rem', sm: '1.4rem' }, fontWeight: 400 }),
                  ...{ textAlign: 'justify' }
                }}
              >
                {cmp.text}
              </Typography>
            )}
            {cmp.image !== null && cmp.image !== undefined && (
              <Box
                component="img"
                src={cmp.image}
                alt="project image"
                loading="lazy"
                sx={{
                  width: { xs: cmp.text !== null && cmp.text !== undefined ? '85%' : '100%', sm: cmp.text !== null ? '50%' : '100%' },
                  mx: { xs: 'auto', sm: 0 },
                  height: 'auto',
                  display: 'block',
                  bgcolor: '#F5F5F5',
                }}
              />
            )}
          </Box>
        ))}
      </Stack>
    </Paper>
  )
}
