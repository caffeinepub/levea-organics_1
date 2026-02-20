export const IMAGES = {
  // Logo
  logo: '/assets/generated/logo.dim_400x100.png',

  // Hero
  heroGhee: '/assets/generated/hero-ghee.dim_1920x800.png',

  // Trust Badge Icons
  iconNatural: '/assets/generated/icon-natural.dim_64x64.png',
  iconNoChemicals: '/assets/generated/icon-no-chemicals.dim_64x64.png',
  iconFarmFresh: '/assets/generated/icon-farm-fresh.dim_64x64.png',
  iconLabTested: '/assets/generated/icon-lab-tested.dim_64x64.png',

  // Products
  productGhee: '/assets/generated/product-ghee.dim_600x600.png',
  productNeyyodialu: '/assets/generated/product-neyyodialu.dim_600x600.png',
  productPindodalu: '/assets/generated/product-pindodalu.dim_600x600.png',
  productHoney: '/assets/generated/product-honey.dim_600x600.png',
  productTurmeric: '/assets/generated/product-turmeric.dim_600x600.png',

  // Process
  processMilk: '/assets/generated/process-milk.dim_300x300.png',
  processCurd: '/assets/generated/process-curd.dim_300x300.png',
  processButter: '/assets/generated/process-butter.dim_300x300.png',
  processGhee: '/assets/generated/process-ghee.dim_300x300.png',

  // Instagram Gallery
  instagram1: '/assets/generated/instagram-1.dim_400x400.png',
  instagram2: '/assets/generated/instagram-2.dim_400x400.png',
  instagram3: '/assets/generated/instagram-3.dim_400x400.png',
  instagram4: '/assets/generated/instagram-4.dim_400x400.png',
  instagram5: '/assets/generated/instagram-5.dim_400x400.png',
  instagram6: '/assets/generated/instagram-6.dim_400x400.png',

  // 404
  cow404: '/assets/generated/cow-404.dim_600x600.png',

  // About
  villageScene: '/assets/generated/village-scene.dim_1200x600.png',

  // Helper function to get product image by filename
  getProductImage: (filename: string): string => {
    const imageMap: Record<string, string> = {
      'a2-cow-ghee.jpg': IMAGES.productGhee,
      'neyyodialu.jpg': IMAGES.productNeyyodialu,
      'pindodalu.jpg': IMAGES.productPindodalu,
      'organic-honey.jpg': IMAGES.productHoney,
      'turmeric-powder.jpg': IMAGES.productTurmeric,
    };
    return imageMap[filename] || IMAGES.productGhee;
  },
};
