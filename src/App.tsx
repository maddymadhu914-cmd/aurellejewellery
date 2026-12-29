import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { PageTransitionProvider } from './components/PageTransition';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DrawersAndModals } from './components/DrawersAndModals';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BridalPage } from './pages/BridalPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ContactPage } from './pages/ContactPage';
import { useLenisScrollTrigger } from './lib/useLenisScrollTrigger';

export function App() {
  const lenisRef = useLenisScrollTrigger();

  return (
    <BrowserRouter>
      <StoreProvider>
        <PageTransitionProvider lenisRef={lenisRef}>
          <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
            <Navbar lenisRef={lenisRef} />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage lenisRef={lenisRef} />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/bridal" element={<BridalPage />} />
                <Route path="/our-story" element={<OurStoryPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* Clean redirects from legacy routes */}
                <Route path="/jewellery" element={<Navigate to="/shop" replace />} />
                <Route path="/collections" element={<Navigate to="/shop" replace />} />
                <Route path="/about" element={<Navigate to="/our-story" replace />} />
                <Route path="/maison" element={<Navigate to="/our-story" replace />} />
                <Route path="/craftsmanship" element={<Navigate to="/our-story#craft" replace />} />
                <Route path="/visit" element={<Navigate to="/contact" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
            <DrawersAndModals />
            <FloatingWhatsApp />
          </div>
        </PageTransitionProvider>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
