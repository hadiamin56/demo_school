import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Programs = lazy(() => import('./pages/Programs.jsx').then((m) => ({ default: m.Programs })))
const ProgramDetails = lazy(() => import('./pages/Programs.jsx').then((m) => ({ default: m.ProgramDetails })))
const News = lazy(() => import('./pages/News.jsx').then((m) => ({ default: m.News })))
const NewsDetails = lazy(() => import('./pages/News.jsx').then((m) => ({ default: m.NewsDetails })))
const Teachers = lazy(() => import('./pages/Teachers.jsx').then((m) => ({ default: m.Teachers })))
const TeacherDetails = lazy(() => import('./pages/Teachers.jsx').then((m) => ({ default: m.TeacherDetails })))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const DailyPlan = lazy(() => import('./pages/DailyPlan.jsx'))
const Facilities = lazy(() => import('./pages/Facilities.jsx'))
const Admissions = lazy(() => import('./pages/Admissions.jsx'))
const Events = lazy(() => import('./pages/Events.jsx'))
const Faq = lazy(() => import('./pages/Faq.jsx'))
const Careers = lazy(() => import('./pages/Careers.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Terms = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Terms })))
const Privacy = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Privacy })))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Reviews = lazy(() => import('./pages/Reviews.jsx'))
const Menu = lazy(() => import('./pages/Menu.jsx'))
const VirtualTour = lazy(() => import('./pages/VirtualTour.jsx'))
const Portal = lazy(() => import('./pages/Portal.jsx'))
const Safety = lazy(() => import('./pages/Safety.jsx'))

const preload = () => Promise.all([
  import('./pages/About.jsx'), import('./pages/Programs.jsx'), import('./pages/News.jsx'), import('./pages/Teachers.jsx'), import('./pages/Gallery.jsx'),
  import('./pages/DailyPlan.jsx'), import('./pages/Facilities.jsx'), import('./pages/Admissions.jsx'), import('./pages/Events.jsx'), import('./pages/Faq.jsx'),
  import('./pages/Careers.jsx'), import('./pages/Contact.jsx'), import('./pages/Reviews.jsx'), import('./pages/Menu.jsx'), import('./pages/VirtualTour.jsx'),
  import('./pages/Portal.jsx'), import('./pages/Safety.jsx'), import('./pages/Legal.jsx'), import('./pages/NotFound.jsx'),
])

export default function App() {
  useEffect(() => { const t = setTimeout(preload, 300); return () => clearTimeout(t) }, [])
  return (
    <Suspense fallback={<div className="grid min-h-[60vh] place-items-center"><span className="size-10 animate-spin rounded-full border-4 border-peach border-t-maroon" /></div>}>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="programs" element={<Programs />} />
        <Route path="programs/:slug" element={<ProgramDetails />} />
        <Route path="news" element={<News />} />
        <Route path="news/:slug" element={<NewsDetails />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="teachers/:slug" element={<TeacherDetails />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="daily-plan" element={<DailyPlan />} />
        <Route path="facilities" element={<Facilities />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="events" element={<Events />} />
        <Route path="faq" element={<Faq />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="menu" element={<Menu />} />
        <Route path="virtual-tour" element={<VirtualTour />} />
        <Route path="portal" element={<Portal />} />
        <Route path="safety" element={<Safety />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  )
}
