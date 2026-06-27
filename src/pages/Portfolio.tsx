/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PortfolioService } from '../services/api.js';
import { PortfolioItem } from '../types.js';
import { Search, SlidersHorizontal, Plus, X, ArrowLeft, ArrowRight, Loader2, ImagePlus, Check, RotateCw } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const queryClient = useQueryClient();

  // Fetch items from MongoDB using Tanstack React Query (Data Fetching + Caching + Refetching)
  const { 
    data: items = [], 
    isLoading, 
    isError, 
    error, 
    refetch 
  } = useQuery<PortfolioItem[]>({
    queryKey: ['portfolio'],
    queryFn: () => PortfolioService.list(),
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Wedding' | 'Pre-Wedding' | 'Birthday' | 'Corporate'>('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Lightbox Modal State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Upload New Masterpiece Drawer State
  const [uploadDrawerOpen, setUploadDrawerOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCat, setNewCat] = useState<'Wedding' | 'Pre-Wedding' | 'Birthday' | 'Corporate'>('Wedding');
  const [newUrl, setNewUrl] = useState('');
  const [base64File, setBase64File] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Categories list
  const categories: ('All' | 'Wedding' | 'Pre-Wedding' | 'Birthday' | 'Corporate')[] = [
    'All', 'Wedding', 'Pre-Wedding', 'Birthday', 'Corporate'
  ];

  // Filter items dynamically
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const cleanSearch = searchQuery.toLowerCase().trim();
      const matchesSearch = cleanSearch === '' || 
        item.title.toLowerCase().includes(cleanSearch) || 
        item.description.toLowerCase().includes(cleanSearch);
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  // Handle Page Calculations
  const paginatedItems = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredItems, currentPage]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;

  // Reset page when queries transform
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  // Base64 Reader for direct file upload integration
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBase64File(reader.result as string);
        setNewUrl(''); // reset text input if file attached
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload mutation using React Query
  const uploadMutation = useMutation({
    mutationFn: (newPortfolio: Partial<PortfolioItem> & { base64Image?: string }) => 
      PortfolioService.create(newPortfolio),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      setUploadSuccess(true);
      setNewTitle('');
      setNewDesc('');
      setNewUrl('');
      setBase64File(null);
      setTimeout(() => {
        setUploadSuccess(false);
        setUploadDrawerOpen(false);
      }, 1500);
    },
    onError: (err: any) => {
      console.error("⚠️ Failed to upload masterpiece:", err);
    }
  });

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    uploadMutation.mutate({
      title: newTitle,
      category: newCat,
      description: newDesc,
      imageUrl: newUrl || undefined,
      base64Image: base64File || undefined
    });
  };

  const isUploading = uploadMutation.isPending;

  // Lightbox Navigation Controls
  const handleNextLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrevLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div id="portfolio-view" className="py-16 md:py-24 bg-offwhite min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editor Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-2">Our Visual Symphony</span>
            <h1 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-tight">Siri Art Archives</h1>
            <p className="text-sm text-gray-500 mt-2 font-light max-w-lg leading-relaxed">
              Browse through our premium, high-composition photographic chapters. Filter by aesthetic scope or search across title collections.
            </p>
          </div>
          
          <button
            onClick={() => setUploadDrawerOpen(true)}
            className="inline-flex items-center gap-2 cursor-pointer bg-white px-5 py-3 rounded-full border border-gold-200 text-gold-600 hover:bg-gold-50 font-sans text-xs uppercase font-bold tracking-widest shadow-xs transition-all"
          >
            <Plus className="w-4 h-4 text-gold-500" />
            Share Masterpiece
          </button>
        </div>

        {/* Filters and Search Utility Rail */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-10 shadow-xs flex flex-col lg:flex-row gap-6 justify-between items-center">
          
          {/* Tabs Filter */}
          <div className="flex flex-wrap gap-2 items-center w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gold-500 text-white shadow-xs'
                    : 'bg-offwhite text-gray-400 hover:text-charcoal hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-offwhite pl-11 pr-4 py-2.5 rounded-xl text-xs font-sans border border-gray-100 text-charcoal placeholder-gray-400 focus:outline-none focus:border-gold-300 focus:bg-white transition-all"
            />
          </div>

        </div>

        {/* Connection Failure Error Block */}
        {isError && (
          <div className="bg-white rounded-2xl border border-red-100 p-12 text-center max-w-md mx-auto my-12 shadow-sm">
            <span className="text-red-500 text-4xl block mb-3">⚠️</span>
            <h3 className="font-display text-base text-charcoal font-semibold">Failed to load the visual catalog</h3>
            <p className="text-xs text-gray-500 mt-2 font-light leading-relaxed">
              {error instanceof Error ? error.message : 'An error occurred during network transfer. Please try again.'}
            </p>
            <button
              onClick={() => refetch()}
              className="mt-6 inline-flex items-center gap-2 cursor-pointer bg-gold-50 px-5 py-3 rounded-full border border-gold-200 text-gold-600 hover:bg-gold-100 font-sans text-xs uppercase font-bold tracking-widest transition-all"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Retry Connection
            </button>
          </div>
        )}

        {/* Skeleton Box Loaders */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden h-[340px] flex flex-col justify-end p-6 space-y-3 animate-pulse">
                <div className="h-6 bg-gray-100 w-2/3 rounded-md"></div>
                <div className="h-4 bg-gray-100 w-1/3 rounded-md"></div>
                <div className="h-3 bg-gray-100 w-full rounded-md"></div>
              </div>
            ))}
          </div>
        )}

        {/* Empty Collection Block */}
        {!isLoading && !isError && filteredItems.length === 0 && (
          <div className="bg-white rounded-2xl border border-dashed border-gray-200 py-20 px-4 text-center">
            <span className="text-gray-300 block font-sans text-5xl mb-4">📷</span>
            <h3 className="font-display text-lg text-charcoal font-medium">No masterpieces matching your parameters</h3>
            <p className="text-xs text-gray-400 font-light mt-1.5 max-w-md mx-auto">
              Experiment checking alternative category tabs or clear your search input keywords.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-6 text-xs uppercase cursor-pointer tracking-widest font-bold px-4 py-2 bg-gold-100 hover:bg-gold-200 rounded text-gold-600 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Primary Masonry Grid */}
        {!isLoading && !isError && filteredItems.length > 0 && (
          <div>
            
            {/* Masonry-Style Container */}
            <div className="masonry-grid-3">
              {paginatedItems.map((item, index) => {
                const uniqueGridIndex = (currentPage - 1) * itemsPerPage + index;
                return (
                  <div
                    key={item._id}
                    className="masonry-item group relative rounded-2xl overflow-hidden cursor-pointer shadow-md bg-white border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 origin-center"
                    onClick={() => setLightboxIndex(uniqueGridIndex)}
                  >
                    <div className="aspect-auto overflow-hidden relative">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="w-full object-cover max-h-[500px] transition-transform duration-700 ease-out group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                    </div>
                    
                    {/* Caption block details */}
                    <div className="p-5.5 bg-white border-t border-gray-100 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-sans font-bold uppercase text-gold-600 tracking-wider bg-gold-50 border border-gold-100 px-2.5 py-0.5 rounded-full inline-block">
                          {item.category}
                        </span>
                        <h4 className="font-display font-medium text-base text-charcoal group-hover:text-gold-600 transition-colors mt-3">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-400 font-light line-clamp-2 mt-1.5">
                          {item.description}
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-500 uppercase tracking-widest font-semibold group-hover:text-gold-600 transition-colors">
                        <span>Enlarge Capture</span>
                        <span>&rarr;</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-16 bg-white py-4.5 px-6 rounded-full border border-gray-100 shadow-xs max-w-sm mx-auto">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="p-2 rounded-full border border-gray-200 bg-white text-gray-500 hover:text-gold-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-gray-400 px-4">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="p-2 rounded-full border border-gray-200 bg-white text-gray-500 hover:text-gold-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        )}

      </div>

      {/* LIGHTBOX VIEWER CORE */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-8 animate-fade-in-up"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Panel */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
            title="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Navigation */}
          <button
            onClick={handlePrevLightbox}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors block"
            title="Previous Landscape"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Center visual card container */}
          <div
            className="max-w-4xl max-h-[85vh] w-full flex flex-col bg-charcoal/40 rounded-2xl overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 overflow-hidden flex items-center justify-center bg-black/30">
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                className="max-h-[60vh] max-w-full object-contain mx-auto animate-scale-up"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Context bar */}
            <div className="p-6 bg-white border-t border-gray-100 text-charcoal">
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded">
                  {filteredItems[lightboxIndex].category}
                </span>
                <span className="text-gray-300 font-mono text-[10px]">Reference Index {lightboxIndex + 1} of {filteredItems.length}</span>
              </div>
              <h3 className="font-display font-medium text-xl text-charcoal mt-2.5">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed mt-2">
                {filteredItems[lightboxIndex].description}
              </p>
            </div>
          </div>

          {/* Right Navigation */}
          <button
            onClick={handleNextLightbox}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors block"
            title="Next Landscape"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* SHARE YOUR PHOTOS MASTERPIECE DRAWER (Dynamic API creator) */}
      {uploadDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-100 overflow-hidden transform animate-scale-up">
            
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2">
                <ImagePlus className="w-4 h-4 text-gold-500" />
                <h3 className="font-display font-medium text-lg text-charcoal">Curate Masterpiece</h3>
              </div>
              <button
                onClick={() => setUploadDrawerOpen(false)}
                className="p-1 rounded-full hover:bg-gray-200 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              
              {uploadSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-charcoal text-base font-semibold">Archived Successfully</h4>
                  <p className="text-xs text-gray-400 font-light">Saved in your secure database cache!</p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Piece Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Classic Bridal Morning Light"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-offwhite px-4 py-2.5 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Niche Category</label>
                      <select
                        value={newCat}
                        onChange={(e) => setNewCat(e.target.value as any)}
                        className="w-full bg-offwhite px-3 py-2.5 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                      >
                        <option value="Wedding">Wedding</option>
                        <option value="Pre-Wedding">Pre-Wedding</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Corporate">Corporate</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Direct image URL</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={newUrl}
                        onChange={(e) => { setNewUrl(e.target.value); setBase64File(null); }}
                        className="w-full bg-offwhite px-3 py-2.5 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-center text-xs font-mono text-gray-400 my-1">— OR ATTACH IMAGE FILE —</span>
                    <div className="relative border-2 border-dashed border-gray-200 hover:border-gold-300 rounded-xl p-4 bg-offwhite hover:bg-gold-50/20 text-center cursor-pointer transition-all">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <span className="text-xs text-gold-600 font-semibold block">
                        {base64File ? "✓ File selection ready for base64 upload" : "Click to select JPG / PNG file"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Art Direction Narrative</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="e.g. Candid captures framing the symmetry of the courtyard columns in Udaipur palace."
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full bg-offwhite px-4 py-2.5 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                    />
                  </div>

                  <div className="pt-3 flex justify-end gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setUploadDrawerOpen(false)}
                      className="px-4 py-2.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isUploading}
                      className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white rounded-lg flex items-center justify-center gap-2 font-bold cursor-pointer disabled:opacity-50"
                    >
                      {isUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Save Capture"}
                    </button>
                  </div>
                </>
              )}

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
