import { AppBar, Box, Button, Card, CardActionArea, CardContent, Chip, Container, Stack, Step, StepContent, StepLabel, Stepper, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import { ArrowOutward, Email, GitHub, LinkedIn } from '@mui/icons-material';
import appIcon from './assets/showcase-icon.png';
import { featured, links, pipeline, route, skills, stats, work } from './data.js';

const grid = (md, sm = '1fr', xs = '1fr') => ({ display: 'grid', gap: 2, gridTemplateColumns: { xs, sm, md } });
const pill = { borderRadius: 999, py: 0.75, px: 2 };
const onDark = { color: '#fff', '&:hover': { bgcolor: '#333' } };
const grey = { bgcolor: '#f3f3f3', color: '#000', '&:hover': { bgcolor: '#e2e2e2' } };

function Section({ id, title, children }) {
  return (
    <Container component="section" id={id} maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Typography variant="h2" sx={{ mb: 4 }}>{title}</Typography>
      {children}
    </Container>
  );
}

function Header() {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: '#000' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Typography sx={{ fontSize: '1.4rem', fontWeight: 600, mr: 3, whiteSpace: 'nowrap' }}>John Tse</Typography>
          <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {['Experience', 'Projects', 'Skills'].map((n) => (
              <Button key={n} href={`#${n.toLowerCase()}`} sx={{ ...pill, ...onDark, fontSize: '.9rem' }}>{n}</Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <Button href={links.github} aria-label="GitHub" sx={{ ...pill, ...onDark, minWidth: 0, px: { xs: 1, md: 2 } }}><GitHub /></Button>
          <Button href={links.linkedin} aria-label="LinkedIn" sx={{ ...pill, ...onDark, minWidth: 0, px: { xs: 1, md: 2 } }}><LinkedIn /></Button>
          <Button href={links.email} variant="contained" sx={{ ...pill, bgcolor: '#fff', color: '#000', fontSize: '.9rem', whiteSpace: 'nowrap', '&:hover': { bgcolor: '#e2e2e2' } }}>Email me</Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

function Hero() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 }, ...grid('1.1fr .9fr'), gap: { xs: 5, md: 10 }, alignItems: 'center' }}>
      <Box>
        <Typography variant="h1">I own projects from first design to production</Typography>
        <Typography color="text.secondary" sx={{ fontSize: '1.15rem', mt: 3, mb: 4 }}>
          Full-stack developer working in C#/.NET, SQL Server and React. Software Engineer at Distribution Management in Philadelphia, where I lead most of our integration work: B2B connections, APIs and automation.
        </Typography>
        <Stack direction="row" useFlexGap spacing={1.5} sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" href={links.email} startIcon={<Email />}>Get in touch</Button>
          <Button href={links.github} startIcon={<GitHub />} sx={grey}>GitHub</Button>
          <Button href={links.linkedin} startIcon={<LinkedIn />} sx={grey}>LinkedIn</Button>
        </Stack>
      </Box>
      <Card variant="outlined" sx={{ borderRadius: 4, boxShadow: '0 4px 24px rgba(0,0,0,.12)' }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h3" sx={{ mb: 2 }}>Route of a B2B order</Typography>
          <Stack spacing={1}>
            {route.map(([title, detail], i) => (
              <Box key={title} sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#f3f3f3', borderRadius: 2, p: 1.75 }}>
                <Box sx={{ width: 10, height: 10, flexShrink: 0, bgcolor: '#000', borderRadius: i === route.length - 1 ? 0 : '50%' }} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>{title}</Typography>
                  <Typography variant="body2" color="text.secondary">{detail}</Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}

export default function App() {
  const wide = useMediaQuery(useTheme().breakpoints.up('md'));
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Box sx={{ bgcolor: '#000', color: '#fff', py: 6 }}>
          <Container maxWidth="lg" sx={{ ...grid('repeat(4,1fr)', 'repeat(2,1fr)', 'repeat(2,1fr)'), gap: 4 }}>
            {stats.map(([value, label]) => (
              <Box key={value}>
                <Typography sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, fontWeight: 700 }}>{value}</Typography>
                <Typography sx={{ color: '#afafaf' }}>{label}</Typography>
              </Box>
            ))}
          </Container>
        </Box>

        <Section id="experience" title="Experience">
          <Typography variant="h3">Software Engineer I · Distribution Management</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>July 2024 – Present · Philadelphia, PA</Typography>
          <Box sx={grid('repeat(3,1fr)', 'repeat(2,1fr)')}>
            {work.map(([title, text, tags]) => (
              <Card key={title} elevation={0} sx={{ bgcolor: '#f3f3f3', borderRadius: 3 }}>
                <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Typography variant="h3">{title}</Typography>
                  <Typography variant="body2" sx={{ flexGrow: 1, lineHeight: 1.6 }}>{text}</Typography>
                  <Stack direction="row" spacing={1}>
                    {tags.map((t) => <Chip key={t} label={t} size="small" sx={{ bgcolor: '#fff', fontWeight: 500 }} />)}
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Box>
          <Typography variant="h3" sx={{ mt: 5 }}>UI/UX Developer Intern · Evergreen Investments</Typography>
          <Typography color="text.secondary" sx={{ mb: 1 }}>July – August 2022 · Remote</Typography>
          <Typography>Designed and built an internal property intelligence tool that brings school ratings, walkability, appreciation and tax data together for realtors.</Typography>
        </Section>

        <Section id="projects" title="Projects">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
            <Box component="img" src={appIcon} alt="Showcase app icon" sx={{ width: 64, height: 64, borderRadius: 3 }} />
            <Typography variant="h3">Showcase</Typography>
          </Box>
          <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 720 }}>
            A mobile app for trading card collectors and stores to manage singles, sealed products and live inventory. Work in progress.
          </Typography>
          <Button variant="contained" href="https://showcase-app-zeta.vercel.app/" target="_blank" rel="noopener" endIcon={<ArrowOutward />} sx={{ mb: 4 }}>Visit the landing page</Button>
          <Stepper orientation={wide ? 'horizontal' : 'vertical'} alternativeLabel={wide} activeStep={-1}>
            {pipeline.map(([label, text]) => (
              <Step key={label} active expanded>
                <StepLabel><b>{label}</b>{wide && <><br />{text}</>}</StepLabel>
                {!wide && <StepContent>{text}</StepContent>}
              </Step>
            ))}
          </Stepper>
          <Box component="ul" sx={{ mt: 4, pl: 2.5, lineHeight: 1.9 }}>
            <li>Inventory ledger with row locking, append-only history and oversell tracking.</li>
            <li>Store data secured with owner-scoped row-level security.</li>
            <li>Serverless functions tested against an in-memory database with mocked AI services.</li>
          </Box>
          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
            {['React Native', 'TypeScript', 'Supabase', 'PostgreSQL'].map((t) => <Chip key={t} label={t} />)}
          </Stack>
          <Typography variant="h3" sx={{ mt: 6, mb: 2 }}>More on GitHub</Typography>
          <Box sx={grid('repeat(3,1fr)')}>
            {featured.map(({ name, repo, text, tags }) => (
              <Card key={repo} variant="outlined" sx={{ borderRadius: 3 }}>
                <CardActionArea href={`${links.github}/${repo}`} target="_blank" rel="noopener" sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="h3" component="h4">{name}</Typography>
                      <ArrowOutward />
                    </Box>
                    <Typography variant="body2" sx={{ flexGrow: 1, lineHeight: 1.6 }}>{text}</Typography>
                    <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
                      {tags.map((t) => <Chip key={t} label={t} size="small" />)}
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </Section>

        <Section id="skills" title="Skills">
          <Stack spacing={3}>
            {skills.map(([group, items]) => (
              <Box key={group} sx={grid('220px 1fr')}>
                <Typography sx={{ fontWeight: 700 }}>{group}</Typography>
                <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
                  {items.map((t) => <Chip key={t} label={t} />)}
                </Stack>
              </Box>
            ))}
            <Box sx={grid('220px 1fr')}>
              <Typography sx={{ fontWeight: 700 }}>Education</Typography>
              <Typography>B.A. Computer Science, Hunter College (CUNY), May 2023</Typography>
            </Box>
          </Stack>
        </Section>
      </main>

      <Box component="footer" id="contact" sx={{ bgcolor: '#000', color: '#fff', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2">Get in touch</Typography>
          <Typography sx={{ color: '#afafaf', mt: 1, mb: 4 }}>Have a system that needs to talk to another one? I'd like to hear about it.</Typography>
          <Stack direction="row" useFlexGap spacing={1.5} sx={{ flexWrap: 'wrap' }}>
            <Button href={links.email} variant="contained" startIcon={<Email />} sx={{ bgcolor: '#fff', color: '#000', '&:hover': { bgcolor: '#e2e2e2' } }}>jtse63@gmail.com</Button>
            <Button href={links.github} startIcon={<GitHub />} sx={onDark}>GitHub</Button>
            <Button href={links.linkedin} startIcon={<LinkedIn />} sx={onDark}>LinkedIn</Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
