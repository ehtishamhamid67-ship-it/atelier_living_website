import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, Search, Trash2, X } from 'lucide-react';
import {
  COLLECTIONS,
  JOURNAL_ARTICLES,
  JournalArticle,
  PRODUCTS,
  ProductItem,
  SERVICES,
} from '../data/atelierData';
import { FurnitureIllustration } from './FurnitureIllustration';

export interface BagItem {
  product: ProductItem;
  finishIndex: number;
  quantity: number;
}

/* 1. PRODUCT DETAIL MODAL */
interface ProductDetailModalProps {
  product: ProductItem | null;
  initialFinishIndex: number;
  onClose: () => void;
  onAddToBag: (product: ProductItem, finishIndex: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialFinishIndex,
  onClose,
  onAddToBag,
}) => {
  const [finishIndex, setFinishIndex] = useState(initialFinishIndex);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setFinishIndex(initialFinishIndex);
    setJustAdded(false);
  }, [product, initialFinishIndex]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeFinish = product.finishes[finishIndex] ?? product.finishes[0];

  const handleAdd = () => {
    onAddToBag(product, finishIndex);
    setJustAdded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1D1B]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[920px] bg-[#FFFFFF] rounded-[6px] border border-[#D5D0C8] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-[3px] bg-[#F7F5F0] text-[#1D1D1B] flex items-center justify-center hover:bg-[#EEEAE2] transition-colors focus-visible:outline-2 focus-visible:outline-[#292824]"
        >
          <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#F7F5F0] border-b md:border-b-0 md:border-r border-[#D5D0C8] aspect-[4/3] md:aspect-auto md:min-h-[460px]">
            <FurnitureIllustration
              type={product.illustrationType}
              primaryHex={activeFinish.hex}
              secondaryHex={activeFinish.secondaryHex}
              dimensions={product.dimensions}
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="type-eyebrow text-[#777968] mb-2">{product.category}</p>
              <h2 id="pdp-title" className="font-serif text-[2rem] font-normal text-[#1D1D1B] mb-2">
                {product.name}
              </h2>
              <p className="text-[1.25rem] font-medium text-[#292824] tabular-nums mb-5">
                ${product.price.toLocaleString('en-US')}
              </p>

              <p className="text-[14.5px] leading-[1.65] text-[#292824]/85 mb-6">
                {product.fullDescription}
              </p>

              {/* Finish selector */}
              <div className="mb-6">
                <p className="text-[12px] uppercase tracking-[0.12em] text-[#777968] mb-2.5">
                  Finish — <span className="text-[#1D1D1B]">{activeFinish.name}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.finishes.map((finish, idx) => (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => {
                        setFinishIndex(idx);
                        setJustAdded(false);
                      }}
                      aria-label={`Select ${finish.name}`}
                      aria-pressed={finishIndex === idx}
                      className={`w-8 h-8 rounded-full border-2 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824] ${
                        finishIndex === idx
                          ? 'border-[#292824] scale-105'
                          : 'border-[#D5D0C8] hover:scale-105'
                      }`}
                      style={{ backgroundColor: finish.hex }}
                    />
                  ))}
                </div>
              </div>

              <dl className="space-y-2.5 py-4 border-y border-[#D5D0C8]/80 text-[13px] mb-6">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#777968]">Dimensions</dt>
                  <dd className="text-[#1D1D1B] text-right tabular-nums">{product.dimensions}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#777968]">Materials</dt>
                  <dd className="text-[#1D1D1B] text-right">{product.materials}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#777968]">Availability</dt>
                  <dd className="text-[#1D1D1B] text-right">{product.leadTime}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3.5 px-6 bg-[#292824] text-[#FFFFFF] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>Added to Selection Bag</span>
                  </>
                ) : (
                  <span>Add to Selection Bag</span>
                )}
              </button>
              <p className="text-[11.5px] text-[#777968] text-center">
                Catalog preview — live checkout &amp; inventory require backend integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. SELECTION BAG SLIDE-OVER DRAWER */
interface SelectionBagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, finishIndex: number, delta: number) => void;
  onRemoveItem: (productId: string, finishIndex: number) => void;
  onRequestQuote: () => void;
}

export const SelectionBagDrawer: React.FC<SelectionBagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-[#1D1D1B]/45 backdrop-blur-[2px]" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Selection Bag"
        className={`absolute top-0 right-0 bottom-0 w-full max-w-[440px] bg-[#F7F5F0] border-l border-[#D5D0C8] flex flex-col transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D5D0C8] bg-[#FFFFFF]">
          <div>
            <h2 className="font-serif text-[1.5rem] text-[#1D1D1B]">Selection Bag</h2>
            <p className="text-[12px] text-[#777968]">Curated pieces for your space</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close selection bag"
            className="w-10 h-10 flex items-center justify-center text-[#292824] hover:bg-[#EEEAE2] rounded-[3px] focus-visible:outline-2 focus-visible:outline-[#292824]"
          >
            <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-serif text-[1.45rem] text-[#1D1D1B] mb-2">
                Your selection bag is empty.
              </p>
              <p className="text-[14px] text-[#777968] max-w-[28ch] mb-6">
                Explore our signature oak, travertine, and linen pieces to curate a room quote.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[#292824] text-[#FFFFFF] text-[13px] font-medium rounded-[3px] hover:bg-[#1D1D1B] transition-colors"
              >
                Browse Furniture
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => {
                const finish = item.product.finishes[item.finishIndex] ?? item.product.finishes[0];
                return (
                  <li
                    key={`${item.product.id}-${item.finishIndex}`}
                    className="flex gap-4 pb-5 border-b border-[#D5D0C8]"
                  >
                    <div className="w-20 h-20 rounded-[3px] border border-[#D5D0C8] bg-[#FFFFFF] flex items-center justify-center shrink-0">
                      <span
                        className="w-8 h-8 rounded-full border border-[#292824]/30"
                        style={{ backgroundColor: finish.hex }}
                        title={finish.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-[1.15rem] text-[#1D1D1B] leading-tight">
                          {item.product.name}
                        </h3>
                        <span className="text-[14px] font-medium text-[#292824] tabular-nums shrink-0">
                          ${(item.product.price * item.quantity).toLocaleString('en-US')}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#777968] mt-0.5 truncate">{finish.name}</p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#D5D0C8] bg-[#FFFFFF] rounded-[3px]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.finishIndex, -1)}
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#292824] hover:bg-[#EEEAE2]"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="px-2.5 text-[13px] tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.finishIndex, 1)}
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#292824] hover:bg-[#EEEAE2]"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.finishIndex)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1.5 text-[#777968] hover:text-[#1D1D1B] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#D5D0C8] bg-[#FFFFFF] space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] text-[#777968]">Estimated Subtotal</span>
              <span className="font-serif text-[1.5rem] text-[#1D1D1B] tabular-nums">
                ${subtotal.toLocaleString('en-US')}
              </span>
            </div>
            <p className="text-[12px] leading-[1.5] text-[#777968] bg-[#F7F5F0] p-3 rounded-[3px] border border-[#D5D0C8]/70">
              Online checkout and payment processing require an ecommerce backend integration. Submit
              this selection to prepare a studio specification request.
            </p>
            <button
              type="button"
              onClick={onRequestQuote}
              className="w-full py-3.5 px-6 bg-[#292824] text-[#FFFFFF] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              Request Studio Quote
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

/* 3. SEARCH MODAL */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onSelectSection: (sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectProduct,
  onSelectArticle,
  onSelectSection,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.materials.toLowerCase().includes(q)
  );
  const matchedCollections = COLLECTIONS.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q)
  );
  const matchedArticles = JOURNAL_ARTICLES.filter(
    (a) =>
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
  );
  const matchedServices = SERVICES.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q)
  );

  const hasResults =
    matchedProducts.length > 0 ||
    matchedCollections.length > 0 ||
    matchedArticles.length > 0 ||
    matchedServices.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Atelier Living"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#1D1D1B]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[680px] bg-[#F7F5F0] border border-[#D5D0C8] rounded-[6px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 bg-[#FFFFFF] border-b border-[#D5D0C8]">
          <Search className="w-4 h-4 text-[#777968] shrink-0" strokeWidth={1.7} aria-hidden="true" />
          <label htmlFor="atelier-search-input" className="sr-only">
            Search furniture, collections, services, or journal articles
          </label>
          <input
            id="atelier-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search furniture, oak, linen, dining, services..."
            className="flex-1 bg-transparent text-[15px] text-[#1D1D1B] placeholder:text-[#777968] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 flex items-center justify-center text-[#292824] hover:bg-[#EEEAE2] rounded-[3px]"
          >
            <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6">
          {!hasResults ? (
            <p className="text-[14px] text-[#777968] py-8 text-center">
              No pieces or articles matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {matchedProducts.length > 0 && (
                <div>
                  <p className="type-eyebrow text-[#777968] mb-2.5">Signature Pieces</p>
                  <div className="space-y-1.5">
                    {matchedProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(product);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8]/70 hover:border-[#292824] rounded-[3px] text-left transition-colors"
                      >
                        <div>
                          <span className="font-serif text-[1.1rem] text-[#1D1D1B] block">
                            {product.name}
                          </span>
                          <span className="text-[12px] text-[#777968]">{product.category}</span>
                        </div>
                        <span className="text-[13.5px] font-medium text-[#292824] tabular-nums">
                          ${product.price.toLocaleString('en-US')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedCollections.length > 0 && (
                <div>
                  <p className="type-eyebrow text-[#777968] mb-2.5">Collections</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {matchedCollections.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectSection('#collections');
                        }}
                        className="px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8]/70 hover:border-[#292824] rounded-[3px] text-left transition-colors"
                      >
                        <span className="font-serif text-[1.05rem] text-[#1D1D1B] block">
                          {col.title}
                        </span>
                        <span className="text-[11.5px] text-[#777968]">{col.pieceCount}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedArticles.length > 0 && (
                <div>
                  <p className="type-eyebrow text-[#777968] mb-2.5">Journal</p>
                  <div className="space-y-1.5">
                    {matchedArticles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectArticle(art);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8]/70 hover:border-[#292824] rounded-[3px] text-left transition-colors"
                      >
                        <span className="font-serif text-[1.05rem] text-[#1D1D1B]">
                          {art.title}
                        </span>
                        <span className="text-[12px] text-[#777968] shrink-0 ml-3">
                          {art.readTime}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* 4. JOURNAL ARTICLE READER MODAL */
interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1D1B]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-[680px] max-h-[88vh] overflow-y-auto bg-[#F7F5F0] border border-[#D5D0C8] rounded-[6px] p-7 sm:p-10 lg:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-5 right-5 w-10 h-10 rounded-[3px] text-[#292824] hover:bg-[#EEEAE2] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 text-[12px] text-[#777968] mb-4">
          <span className="uppercase tracking-[0.14em]">{article.plateNumber}</span>
          <span aria-hidden="true">·</span>
          <span className="uppercase tracking-[0.14em]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h2
          id="article-modal-title"
          className="font-serif text-[2rem] sm:text-[2.5rem] leading-[1.12] text-[#1D1D1B] mb-6 pr-8"
        >
          {article.title}
        </h2>

        <p className="font-serif text-[1.25rem] leading-[1.5] text-[#292824]/85 pb-6 mb-6 border-b border-[#D5D0C8]">
          {article.excerpt}
        </p>

        <div className="space-y-5 text-[15.5px] leading-[1.75] text-[#292824]/90">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
};

/* 5. CONSULTATION & CONTACT INQUIRY MODAL */
interface ConsultationModalProps {
  open: boolean;
  defaultService: string;
  bagItems: BagItem[];
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  open,
  defaultService,
  bagItems,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; notes?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setService(defaultService);
      setSubmitted(false);
      setErrors({});
    }
  }, [open, defaultService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; notes?: string } = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!notes.trim() || notes.trim().length < 10) {
      nextErrors.notes = 'Please share a brief note about your space or inquiry (10+ characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1D1B]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#F7F5F0] border border-[#D5D0C8] rounded-[6px] p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry form"
          className="absolute top-5 right-5 w-10 h-10 rounded-[3px] text-[#292824] hover:bg-[#EEEAE2] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <p className="type-eyebrow text-[#777968] mb-2">ATELIER LIVING STUDIO</p>
        <h2 id="consult-modal-title" className="font-serif text-[2rem] text-[#1D1D1B] mb-2 pr-8">
          Book a Design Consultation
        </h2>
        <p className="text-[14px] leading-[1.6] text-[#292824]/80 mb-6">
          Share a few details about your residence or piece selection. Our studio team prepares an
          initial material and spatial review before scheduling.
        </p>

        {submitted ? (
          <div className="bg-[#FFFFFF] border border-[#D5D0C8] rounded-[4px] p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#1D1D1B] font-medium">
              <Check className="w-5 h-5 text-[#777968]" aria-hidden="true" />
              <span>Inquiry Validated &amp; Prepared</span>
            </div>
            <p className="text-[14px] leading-[1.6] text-[#292824]/80">
              Thank you, {name}. Your consultation request for <strong>{service}</strong> has passed
              form validation. Because this site is a static frontend build without a connected email
              or CRM backend, no message has been transmitted externally—the form payload is ready for
              backend endpoint integration.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 bg-[#292824] text-[#FFFFFF] text-[13px] font-medium rounded-[3px] hover:bg-[#1D1D1B] transition-colors"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {bagItems.length > 0 && (
              <div className="p-3.5 bg-[#EEEAE2] border border-[#D5D0C8] rounded-[3px] text-[12.5px] text-[#292824]">
                <span className="font-medium">Attached Selection:</span>{' '}
                {bagItems.map((i) => `${i.quantity}× ${i.product.name}`).join(', ')}
              </div>
            )}

            <div>
              <label htmlFor="consult-name" className="block text-[12.5px] font-medium text-[#292824] mb-1.5">
                Full Name
              </label>
              <input
                id="consult-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8] rounded-[3px] text-[14px] text-[#1D1D1B] focus:outline-none focus:border-[#292824]"
              />
              {errors.name && <p className="text-[12px] text-[#777968] mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="consult-email" className="block text-[12.5px] font-medium text-[#292824] mb-1.5">
                Email Address
              </label>
              <input
                id="consult-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8] rounded-[3px] text-[14px] text-[#1D1D1B] focus:outline-none focus:border-[#292824]"
              />
              {errors.email && <p className="text-[12px] text-[#777968] mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="consult-service" className="block text-[12.5px] font-medium text-[#292824] mb-1.5">
                Service Focus
              </label>
              <select
                id="consult-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8] rounded-[3px] text-[14px] text-[#1D1D1B] focus:outline-none focus:border-[#292824]"
              >
                <option value="Interior Consultation">Interior Consultation</option>
                <option value="Complete Interior Design">Complete Interior Design</option>
                <option value="Furniture & Styling">Furniture &amp; Styling</option>
                <option value="Studio Furniture Quote">Studio Furniture Quote</option>
                <option value="General Studio Inquiry">General Studio Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="consult-notes" className="block text-[12.5px] font-medium text-[#292824] mb-1.5">
                Project Notes &amp; Timeline
              </label>
              <textarea
                id="consult-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your rooms, preferred materials, or timeline..."
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D5D0C8] rounded-[3px] text-[14px] text-[#1D1D1B] focus:outline-none focus:border-[#292824]"
              />
              {errors.notes && <p className="text-[12px] text-[#777968] mt-1">{errors.notes}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-[#292824] text-[#FFFFFF] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* 6. STUDIO POLICY / FAQ MODAL */
const POLICY_CONTENT: Record<string, { title: string; body: string[] }> = {
  faqs: {
    title: 'Frequently Asked Questions',
    body: [
      'Do you work on residential projects outside New York? Yes—our studio collaborates virtually and on-site for residences across North America and Europe.',
      'Can upholstery and wood finishes be customized? Made-to-order seating and tables are available in our curated European oak, ash, walnut, Belgian linen, and bouclé swatches.',
    ],
  },
  shipping: {
    title: 'White-Glove Shipping Information',
    body: [
      'In-stock objects and smaller furniture pieces ship within 5–10 business days. Made-to-order seating typically requires 4–8 weeks in our partner workshops.',
      'All large-scale pieces include white-glove in-room placement and packaging removal.',
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    body: [
      'In-stock furniture may be returned in unused condition within 14 days of delivery. Custom-upholstered and bespoke pieces are crafted to specification and are final sale.',
    ],
  },
  privacy: {
    title: 'Privacy Policy (Illustrative Template)',
    body: [
      'This showcase website operates locally in your browser without external tracking or live customer account databases. Replace this notice with your organization’s legal privacy policy prior to commercial launch.',
    ],
  },
  terms: {
    title: 'Terms & Conditions (Illustrative Template)',
    body: [
      'Atelier Living is an original fictional design brand showcase. Prices, lead times, and studio contact details are illustrative and should be updated with verified business terms before live commerce activation.',
    ],
  },
};

export const PolicyModal: React.FC<{ policyKey: string | null; onClose: () => void }> = ({
  policyKey,
  onClose,
}) => {
  useEffect(() => {
    if (!policyKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policyKey, onClose]);

  if (!policyKey || !POLICY_CONTENT[policyKey]) return null;
  const content = POLICY_CONTENT[policyKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1D1B]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[540px] bg-[#F7F5F0] border border-[#D5D0C8] rounded-[6px] p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-9 h-9 rounded-[3px] text-[#292824] hover:bg-[#EEEAE2] flex items-center justify-center"
        >
          <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <p className="type-eyebrow text-[#777968] mb-2">CLIENT INFORMATION</p>
        <h2 id="policy-modal-title" className="font-serif text-[1.75rem] text-[#1D1D1B] mb-5 pr-8">
          {content.title}
        </h2>
        <div className="space-y-4 text-[14.5px] leading-[1.65] text-[#292824]/85">
          {content.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
