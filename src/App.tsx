import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FeedbackButton from '@/components/FeedbackButton';
import FeedbackAdmin from '@/pages/FeedbackAdmin';
import Landing from '@/pages/Landing';
import Wizard from '@/pages/Wizard';
import Results from '@/pages/Results';
import RouteDetail from '@/pages/RouteDetail';
import Checkout from '@/pages/Checkout';
import Ticket from '@/pages/Ticket';
import Verify from '@/pages/Verify';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="relative isolate flex min-h-screen flex-col bg-transparent">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/hero-bg.jpg')" }}
          >
            <div className="absolute inset-0 bg-[#FDF8EE]/35" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,248,238,0.08),rgba(253,248,238,0.22))]" />
          </div>
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/wizard" element={<Wizard />} />
              <Route path="/results" element={<Results />} />
              <Route path="/route/:id" element={<RouteDetail />} />
              <Route path="/checkout/:id" element={<Checkout />} />
              <Route path="/ticket/:ticketId" element={<Ticket />} />
              <Route path="/verify/:ticketId" element={<Verify />} />
              <Route path="/feedback-admin" element={<FeedbackAdmin />} />
              <Route path="*" element={<Landing />} />
            </Routes>
          </main>
          <Footer />
          <FeedbackButton />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
