import { Link, Box, Typography } from '@mui/material'

export function Footer() {
  return <Box sx={{height: '100px', width: '100vw', display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
    <Typography variant="body3">
      Website by {' '}
      <Link href="https://belegestel.github.io/">
        Belegestel
      </Link>
    </Typography>
  </Box>
}
