import { useEffect, useRef } from 'react'
import { Paper, Box, Button, Typography } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../../data/projects'
import { textFields } from '../../data/data'
import { ProjectCard } from './ProjectCard.tsx'

type ScrollTarget = 'aboutme' | 'projects'

export function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const aboutRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = (location.state as { scrollTo?: ScrollTarget } | null)?.scrollTo
    if (!target) return

    let rafId = 0
    let timeoutId = 0

    const scrollToTarget = () => {
      const el =
        target === 'aboutme'
          ? aboutRef.current ?? document.getElementById('aboutme')
          : projectsRef.current ?? document.getElementById('projects')

      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        navigate('.', { replace: true, state: null })
        return true
      }
      return false
    }

    rafId = requestAnimationFrame(() => {
      if (!scrollToTarget()) {
        timeoutId = window.setTimeout(scrollToTarget, 100)
      }
    })

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(timeoutId)
    }
  }, [location.state, navigate])

  const handleScrollToProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
    <Paper component="main" elevation={0} sx={{ maxWidth: '1250px', mx: 'auto', px: '25px' }}>
      <Box sx={{
        pt: { xs: 10, sm: 16 },
        pb: { xs: 8, sm: 12 },
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', alignContent: 'flex-end',
        mt: 15
      }}>
        <Box
          component="img"
          src={'/images/hero.png'}
          sx={{
            height: { xs: 0, sm: '200px' },
            maxWidth: '80%',
            objectFit: 'contain',
            display: 'block',
            opacity: { xs: 0, sm: '100%' }
          }}
        />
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
        {textFields.homeTitle}
        </Typography>

        <Typography
          variant="body1"
          sx={{ maxWidth: 520, color: 'text.secondary', mb: 4, lineHeight: 1.7, fontSize: {xs: '1.5rem', sm: '2rem'}}}
        >
          {textFields.name}
        </Typography>

        <Button
          variant="contained"
          disableElevation
          onClick={handleScrollToProjects}
          sx={{
            borderRadius: '10px',
            px: '20px',
            py: '10px',
            mt: '5px',
            fontSize: {xs: '0.9rem', sm: '1rem'},
            transition: 'all 100ms ease',
            '&:hover': {
              transform: 'scale(1.05)'
            },
          }}
        >
          View Projects
        </Button>
      </Box>
      <Box ref={aboutRef} id='aboutme' sx={{
        display: 'flex',
        flex: 'row',
        scrollMarginTop: '96px',
      }}>
        <Box
          component="img"
          src={'/images/cover.png'}
          alt={'my face lol'}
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
        >
        </Box>
        <Box>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              mt: {xs: 1.5, sm: 15},
              mb: 1,
              maxWidth: 720,
              fontWeight: 700,
              fontSize: { xs: '1.50rem', md: '3.5rem' },
              lineHeight: 1.12,
              color: 'text.primary',
            }}
          >
            About me
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.7, fontSize: {xs: '0.8rem', md: '1.2rem'}, textAlign: 'justify' }}
          >
            {textFields.aboutMe}
          </Typography>
        </Box>
      </Box>

      <Box
        ref={projectsRef}
        id="projects"
        sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: '96px' }}
      >
          <Typography
            variant="h2"
            component="h1"
            sx={{
              mt: {xs: 1.5, sm: 15},
              mb: 1,
              maxWidth: 720,
              fontWeight: 700,
              fontSize: { xs: '1.50rem', md: '3.5rem' },
              lineHeight: 1.12,
              color: 'text.primary',
            }}
          >
            My projects
          </Typography>

        <Box sx={{display: 'flex', flexDirection: 'column', gap: '50px'}}>
          {projects.map((project, idx) => (
            <ProjectCard project={project} key={idx} />
          ))}
        </Box>
      </Box>
    </Paper>
    </>
  )
}
