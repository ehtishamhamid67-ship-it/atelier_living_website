import React, { useState } from 'react';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Collections } from '../components/Collections';
import { ContactCTA } from '../components/ContactCTA';
import { Footer } from '../components/Footer';
import { Gallery } from '../components/Gallery';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import {
  ArticleModal,
  BagItem,
  ConsultationModal,
  PolicyModal,
  ProductDetailModal,
  SearchModal,
  SelectionBagDrawer,
} from '../components/InteractiveModals';
import { Journal } from '../components/Journal';
import { LifestyleBanner } from '../components/LifestyleBanner';
import { Philosophy } from '../components/Philosophy';
import { Products } from '../components/Products';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { TrustStrip } from '../components/TrustStrip';
import { JournalArticle, ProductItem } from '../data/atelierData';

export const Home: React.FC = () => {
  const [collectionFilter, setCollectionFilter] = useState<string>('all');
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<{
    product: ProductItem;
    finishIndex: number;
  } | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [consultationState, setConsultationState] = useState<{
    open: boolean;
    defaultService: string;
  }>({ open: false, defaultService: 'Interior Consultation' });
  const [policyKey, setPolicyKey] = useState<string | null>(null);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSelectCollection = (collectionId: string) => {
    setCollectionFilter(collectionId === 'bedroom' ? 'all' : collectionId);
    const el = document.querySelector('#furniture');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToBag = (product: ProductItem, finishIndex: number) => {
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.product.id === product.id && i.finishIndex === finishIndex
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, finishIndex, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, finishIndex: number, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.finishIndex === finishIndex
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, finishIndex: number) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.finishIndex === finishIndex)
      )
    );
  };

  const handleOpenConsultation = (defaultService = 'Interior Consultation') => {
    setConsultationState({ open: true, defaultService });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#292824]">
      <AnnouncementBar />
      <Header
        bagCount={bagCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onOpenConsultation={handleOpenConsultation}
      />

      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <Collections
          activeCollectionFilter={collectionFilter}
          onSelectCollection={handleSelectCollection}
        />
        <Philosophy />
        <Products
          activeCollectionFilter={collectionFilter}
          onFilterChange={setCollectionFilter}
          onOpenProduct={(product, finishIndex) =>
            setActiveProduct({ product, finishIndex })
          }
        />
        <LifestyleBanner />
        <Services onSelectService={(serviceTitle) => handleOpenConsultation(serviceTitle)} />
        <Gallery />
        <Testimonials />
        <Journal onReadArticle={(article) => setActiveArticle(article)} />
        <ContactCTA
          onOpenConsultation={handleOpenConsultation}
          onOpenContact={() => handleOpenConsultation('General Studio Inquiry')}
        />
      </main>

      <Footer
        onOpenPolicy={(key) => setPolicyKey(key)}
        onOpenContact={() => handleOpenConsultation('General Studio Inquiry')}
      />

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal
        product={activeProduct?.product ?? null}
        initialFinishIndex={activeProduct?.finishIndex ?? 0}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <SelectionBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onRequestQuote={() => {
          setBagOpen(false);
          handleOpenConsultation('Studio Furniture Quote');
        }}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setActiveProduct({ product, finishIndex: 0 })}
        onSelectArticle={(article) => setActiveArticle(article)}
        onSelectSection={(sectionId) => {
          const el = document.querySelector(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />

      <ConsultationModal
        open={consultationState.open}
        defaultService={consultationState.defaultService}
        bagItems={bagItems}
        onClose={() => setConsultationState((prev) => ({ ...prev, open: false }))}
      />

      <PolicyModal policyKey={policyKey} onClose={() => setPolicyKey(null)} />
    </div>
  );
};
