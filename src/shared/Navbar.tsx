import { useState, type MouseEvent } from 'react'
import { Box, Button, IconButton, Menu, MenuItem } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import MenuIcon from '@mui/icons-material/Menu'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'

export function Navbar() {
  const [projectsAnchorEl, setProjectsAnchorEl] = useState<null | HTMLElement>(null)
  const [mobileAnchorEl, setMobileAnchorEl] = useState<null | HTMLElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  const projectsMenuOpen = Boolean(projectsAnchorEl)
  const mobileMenuOpen = Boolean(mobileAnchorEl)

  const handleOpenProjects = (event: MouseEvent<HTMLElement>) => {
    setProjectsAnchorEl(event.currentTarget)
  }

  const handleCloseProjects = () => {
    setProjectsAnchorEl(null)
  }

  const handleOpenMobileMenu = (event: MouseEvent<HTMLButtonElement>) => {
    setMobileAnchorEl(event.currentTarget)
  }

  const handleCloseMobileMenu = () => {
    setMobileAnchorEl(null)
  }

  const handleAboutClick = () => {
    handleCloseMobileMenu()
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: 'aboutme' } })
      return
    }
    document.getElementById('aboutme')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Box
      component="nav"
      sx={{
        position: { xs: 'sticky', md: 'static' },
        top: { xs: 0, md: 'auto' },
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: 'background.paper',
        width: '100%',
        height: '80px',
        borderBottom: '1px solid',
        borderColor: 'divider',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr auto 1fr', md: '1fr auto 1fr' },
        alignItems: 'center',
        px: 2,
      }}
    >
      {/* Desktop left logo */}
      <Box
        component={RouterLink}
        to="/"
        aria-label="Home"
        sx={{
          gridColumn: 1,
          justifySelf: 'start',
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
        }}
      >
        <Box
          component="img"
          src="/images/logo.png"
          alt="Home"
          sx={{
            height: '60px',
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </Box>

      {/* Mobile centered logo (sm and lower) */}
      <Box
        component={RouterLink}
        to="/"
        aria-label="Home"
        sx={{
          gridColumn: 2,
          justifySelf: 'center',
          display: { xs: 'flex', md: 'none' },
          alignItems: 'center',
        }}
      >
        <Box
          component="img"
          src="/images/logo.png"
          alt="Home"
          sx={{
            height: '52px',
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </Box>

      {/* Desktop centered nav items */}
      <Box
        sx={{
          gridColumn: 2,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: { sm: 8, md: '100px' },
        }}
      >
        <Button
          variant="text"
          component={RouterLink}
          to="/"
          sx={{ color: 'text.primary' }}
        >
          Home
        </Button>

        <Button
          variant="text"
          onClick={handleAboutClick}
          sx={{ color: 'text.primary' }}
        >
          About me
        </Button>

        <Button
          variant="text"
          onClick={handleOpenProjects}
          endIcon={
            <ExpandMoreIcon
              sx={{
                transition: 'transform 0.2s ease',
                transform: projectsMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          }
          aria-controls={projectsMenuOpen ? 'projects-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={projectsMenuOpen ? 'true' : undefined}
          sx={{ color: 'text.primary' }}
        >
          Projects
        </Button>
      </Box>

      {/* Mobile burger button on the right (sm and lower) */}
      <Box
        sx={{
          gridColumn: 3,
          justifySelf: 'end',
          display: { xs: 'flex', md: 'none' },
          alignItems: 'center',
        }}
      >
        <IconButton
          onClick={handleOpenMobileMenu}
          aria-label="Open navigation menu"
          aria-controls={mobileMenuOpen ? 'mobile-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={mobileMenuOpen ? 'true' : undefined}
          sx={{ color: 'text.primary' }}
        >
          <MenuIcon
            sx={{
              transition: 'transform 0.25s ease',
              transform: mobileMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            }}
          />
        </IconButton>
      </Box>

      {/* Mobile burger dropdown */}
      <Menu
        id="mobile-menu"
        anchorEl={mobileAnchorEl}
        open={mobileMenuOpen}
        onClose={handleCloseMobileMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem
          component={RouterLink}
          to="/"
          onClick={handleCloseMobileMenu}
        >
          Home
        </MenuItem>

        <MenuItem onClick={handleAboutClick}>
          About me
        </MenuItem>

        <MenuItem onClick={handleOpenProjects}>
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <span>Projects</span>
            <ExpandMoreIcon
              fontSize="small"
              sx={{
                transition: 'transform 0.2s ease',
                transform: projectsMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </Box>
        </MenuItem>
      </Menu>

      {/* Separate Projects dropdown (used on both desktop and mobile) */}
      <Menu
        id="projects-menu"
        anchorEl={projectsAnchorEl}
        open={projectsMenuOpen}
        onClose={handleCloseProjects}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        {projects.map((project) => (
          <MenuItem
            key={project.slug}
            component={RouterLink}
            to={`/project/${project.slug}`}
            onClick={() => {
              handleCloseProjects()
              handleCloseMobileMenu()
            }}
          >
            {project.dropdownTitle ?? project.title}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  )
}
