import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [
      // Mobiles - Samsung
      {
        id: 1,
        name: 'Samsung Galaxy S24 Ultra',
        price: 1199.99,
        category: 'Mobiles',
        brand: 'Samsung',
        image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=300&fit=crop',
        description: 'Latest flagship with 200MP camera and S Pen',
        rating: 4.9,
        stock: 25,
      },
      {
        id: 2,
        name: 'Samsung Galaxy A54',
        price: 449.99,
        category: 'Mobiles',
        brand: 'Samsung',
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop',
        description: 'Mid-range phone with great camera',
        rating: 4.6,
        stock: 50,
      },
      
      // Mobiles - Apple iPhone
      {
        id: 3,
        name: 'Apple iPhone 15 Pro Max',
        price: 1299.99,
        category: 'Mobiles',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1592286927505-83bb8b7d84e6?w=400&h=300&fit=crop',
        description: 'Titanium design with A17 Pro chip',
        rating: 4.9,
        stock: 30,
      },
      {
        id: 4,
        name: 'Apple iPhone 14',
        price: 799.99,
        category: 'Mobiles',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1663499482523-1e351f7c22c3?w=400&h=300&fit=crop',
        description: 'Previous gen iPhone with excellent value',
        rating: 4.7,
        stock: 40,
      },
      
      // Mobiles - OnePlus
      {
        id: 5,
        name: 'OnePlus 12 Pro',
        price: 899.99,
        category: 'Mobiles',
        brand: 'OnePlus',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
        description: 'Flagship killer with 100W fast charging',
        rating: 4.7,
        stock: 35,
      },
      
      // Mobiles - Xiaomi
      {
        id: 6,
        name: 'Xiaomi 14 Pro',
        price: 749.99,
        category: 'Mobiles',
        brand: 'Xiaomi',
        image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&h=300&fit=crop',
        description: 'Premium phone with Leica camera',
        rating: 4.6,
        stock: 45,
      },
      
      // Mobiles - Google Pixel
      {
        id: 7,
        name: 'Google Pixel 8 Pro',
        price: 999.99,
        category: 'Mobiles',
        brand: 'Google',
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop',
        description: 'Best AI features and camera quality',
        rating: 4.8,
        stock: 30,
      },
      
      // Mobiles - Oppo
      {
        id: 8,
        name: 'Oppo Find X6 Pro',
        price: 849.99,
        category: 'Mobiles',
        brand: 'Oppo',
        image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=300&fit=crop',
        description: 'Flagship with Hasselblad camera',
        rating: 4.5,
        stock: 25,
      },
      
      // Shoes - Nike
      {
        id: 9,
        name: 'Nike Air Max 270',
        price: 159.99,
        category: 'Shoes',
        brand: 'Nike',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
        description: 'Iconic Nike Air cushioning for all-day comfort',
        rating: 4.7,
        stock: 80,
      },
      {
        id: 10,
        name: 'Nike React Infinity Run',
        price: 179.99,
        category: 'Shoes',
        brand: 'Nike',
        image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=300&fit=crop',
        description: 'Running shoes designed to reduce injury',
        rating: 4.8,
        stock: 60,
      },
      
      // Shoes - Adidas
      {
        id: 11,
        name: 'Adidas Ultraboost 23',
        price: 189.99,
        category: 'Shoes',
        brand: 'Adidas',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop',
        description: 'Energy-returning running shoes',
        rating: 4.8,
        stock: 70,
      },
      {
        id: 12,
        name: 'Adidas Stan Smith',
        price: 89.99,
        category: 'Shoes',
        brand: 'Adidas',
        image: 'https://images.unsplash.com/photo-1590099033615-be195f8d575c?w=400&h=300&fit=crop',
        description: 'Classic tennis-inspired sneakers',
        rating: 4.6,
        stock: 100,
      },
      
      // Shoes - Puma
      {
        id: 13,
        name: 'Puma RS-X³',
        price: 119.99,
        category: 'Shoes',
        brand: 'Puma',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop',
        description: 'Retro-futuristic running style',
        rating: 4.5,
        stock: 55,
      },
      
      // Shoes - Reebok
      {
        id: 14,
        name: 'Reebok Nano X3',
        price: 149.99,
        category: 'Shoes',
        brand: 'Reebok',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop',
        description: 'CrossFit training shoes',
        rating: 4.7,
        stock: 45,
      },
      
      // Shoes - New Balance
      {
        id: 15,
        name: 'New Balance 990v6',
        price: 199.99,
        category: 'Shoes',
        brand: 'New Balance',
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=300&fit=crop',
        description: 'Premium Made in USA running shoes',
        rating: 4.9,
        stock: 40,
      },
      
      // Laptops - Apple
      {
        id: 16,
        name: 'Apple MacBook Pro 16" M3',
        price: 2499.99,
        category: 'Laptops',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
        description: 'Professional laptop with M3 chip',
        rating: 4.9,
        stock: 20,
      },
      
      // Laptops - Dell
      {
        id: 17,
        name: 'Dell XPS 15',
        price: 1899.99,
        category: 'Laptops',
        brand: 'Dell',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
        description: 'Premium Windows laptop with stunning display',
        rating: 4.7,
        stock: 25,
      },
      
      // Laptops - HP
      {
        id: 18,
        name: 'HP Spectre x360',
        price: 1599.99,
        category: 'Laptops',
        brand: 'HP',
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop',
        description: '2-in-1 convertible laptop',
        rating: 4.6,
        stock: 30,
      },
      
      // Laptops - Lenovo
      {
        id: 19,
        name: 'Lenovo ThinkPad X1 Carbon',
        price: 1799.99,
        category: 'Laptops',
        brand: 'Lenovo',
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop',
        description: 'Business laptop with military-grade durability',
        rating: 4.8,
        stock: 35,
      },
      
      // Tablets - Apple
      {
        id: 20,
        name: 'Apple iPad Pro 12.9"',
        price: 1099.99,
        category: 'Tablets',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop',
        description: 'Professional tablet with M2 chip',
        rating: 4.9,
        stock: 40,
      },
      
      // Tablets - Samsung
      {
        id: 21,
        name: 'Samsung Galaxy Tab S9',
        price: 799.99,
        category: 'Tablets',
        brand: 'Samsung',
        image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop',
        description: 'Android tablet with S Pen',
        rating: 4.7,
        stock: 50,
      },
      
      // Smartwatches - Apple
      {
        id: 22,
        name: 'Apple Watch Series 9',
        price: 429.99,
        category: 'Smartwatches',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=300&fit=crop',
        description: 'Advanced health and fitness tracking',
        rating: 4.8,
        stock: 60,
      },
      
      // Smartwatches - Samsung
      {
        id: 23,
        name: 'Samsung Galaxy Watch 6',
        price: 329.99,
        category: 'Smartwatches',
        brand: 'Samsung',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
        description: 'Comprehensive health monitoring',
        rating: 4.6,
        stock: 55,
      },
      
      // Headphones - Sony
      {
        id: 24,
        name: 'Sony WH-1000XM5',
        price: 399.99,
        category: 'Headphones',
        brand: 'Sony',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
        description: 'Industry-leading noise cancellation',
        rating: 4.9,
        stock: 75,
      },
      
      // Headphones - Bose
      {
        id: 25,
        name: 'Bose QuietComfort 45',
        price: 329.99,
        category: 'Headphones',
        brand: 'Bose',
        image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop',
        description: 'Premium noise cancelling headphones',
        rating: 4.8,
        stock: 65,
      },
      
      // Headphones - Apple
      {
        id: 26,
        name: 'Apple AirPods Pro 2',
        price: 249.99,
        category: 'Headphones',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=300&fit=crop',
        description: 'True wireless earbuds with ANC',
        rating: 4.7,
        stock: 100,
      },
      
      // Cameras - Canon
      {
        id: 27,
        name: 'Canon EOS R6 Mark II',
        price: 2499.99,
        category: 'Cameras',
        brand: 'Canon',
        image: 'https://images.unsplash.com/photo-1606918801925-e2c914c4b503?w=400&h=300&fit=crop',
        description: 'Professional mirrorless camera',
        rating: 4.9,
        stock: 15,
      },
      
      // Cameras - Nikon
      {
        id: 28,
        name: 'Nikon Z8',
        price: 3999.99,
        category: 'Cameras',
        brand: 'Nikon',
        image: 'https://images.unsplash.com/photo-1606189934846-a527add8a77b?w=400&h=300&fit=crop',
        description: 'Flagship mirrorless camera',
        rating: 4.9,
        stock: 10,
      },
      
      // Cameras - Sony
      {
        id: 29,
        name: 'Sony Alpha A7 IV',
        price: 2499.99,
        category: 'Cameras',
        brand: 'Sony',
        image: 'https://images.unsplash.com/photo-1606353991783-b9c3e4c0e965?w=400&h=300&fit=crop',
        description: 'Versatile full-frame camera',
        rating: 4.8,
        stock: 20,
      },
      
      // TVs - Samsung
      {
        id: 30,
        name: 'Samsung 65" Neo QLED 4K',
        price: 1799.99,
        category: 'TVs',
        brand: 'Samsung',
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
        description: 'Quantum HDR with Mini LED',
        rating: 4.8,
        stock: 25,
      },
      
      // TVs - LG
      {
        id: 31,
        name: 'LG 65" OLED C3',
        price: 1999.99,
        category: 'TVs',
        brand: 'LG',
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
        description: 'Self-lit OLED pixels for perfect black',
        rating: 4.9,
        stock: 20,
      },
      
      // TVs - Sony
      {
        id: 32,
        name: 'Sony Bravia XR 55"',
        price: 1499.99,
        category: 'TVs',
        brand: 'Sony',
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
        description: 'Cognitive Processor XR technology',
        rating: 4.7,
        stock: 30,
      },
      
      // Gaming Consoles - Sony PlayStation
      {
        id: 33,
        name: 'Sony PlayStation 5',
        price: 499.99,
        category: 'Gaming',
        brand: 'Sony',
        image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=300&fit=crop',
        description: 'Next-gen gaming console',
        rating: 4.9,
        stock: 35,
      },
      
      // Gaming Consoles - Microsoft Xbox
      {
        id: 34,
        name: 'Xbox Series X',
        price: 499.99,
        category: 'Gaming',
        brand: 'Microsoft',
        image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=300&fit=crop',
        description: 'Powerful gaming console with Game Pass',
        rating: 4.8,
        stock: 40,
      },
      
      // Gaming Consoles - Nintendo
      {
        id: 35,
        name: 'Nintendo Switch OLED',
        price: 349.99,
        category: 'Gaming',
        brand: 'Nintendo',
        image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=300&fit=crop',
        description: 'Hybrid gaming console with vibrant OLED screen',
        rating: 4.7,
        stock: 50,
      },
      
      // Speakers - JBL
      {
        id: 36,
        name: 'JBL Charge 5',
        price: 179.99,
        category: 'Speakers',
        brand: 'JBL',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
        description: 'Portable Bluetooth speaker with powerbank',
        rating: 4.7,
        stock: 80,
      },
      
      // Speakers - Sonos
      {
        id: 37,
        name: 'Sonos One SL',
        price: 199.99,
        category: 'Speakers',
        brand: 'Sonos',
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=300&fit=crop',
        description: 'Smart speaker with rich sound',
        rating: 4.6,
        stock: 45,
      },
      
      // Home Appliances - Dyson
      {
        id: 38,
        name: 'Dyson V15 Detect',
        price: 749.99,
        category: 'Home Appliances',
        brand: 'Dyson',
        image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=300&fit=crop',
        description: 'Cordless vacuum with laser detection',
        rating: 4.8,
        stock: 30,
      },
      
      // Home Appliances - iRobot
      {
        id: 39,
        name: 'iRobot Roomba j7+',
        price: 799.99,
        category: 'Home Appliances',
        brand: 'iRobot',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        description: 'Robot vacuum with auto-empty base',
        rating: 4.7,
        stock: 25,
      },
      
      // Furniture - IKEA
      {
        id: 40,
        name: 'IKEA Kivik Sofa',
        price: 799.99,
        category: 'Furniture',
        brand: 'IKEA',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
        description: 'Comfortable 3-seater sofa',
        rating: 4.5,
        stock: 15,
      },
      
      // Furniture - Herman Miller
      {
        id: 41,
        name: 'Herman Miller Aeron Chair',
        price: 1395.99,
        category: 'Furniture',
        brand: 'Herman Miller',
        image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop',
        description: 'Premium ergonomic office chair',
        rating: 4.9,
        stock: 20,
      },
      
      // Kitchen - KitchenAid
      {
        id: 42,
        name: 'KitchenAid Stand Mixer',
        price: 449.99,
        category: 'Kitchen',
        brand: 'KitchenAid',
        image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=300&fit=crop',
        description: 'Professional 5-quart stand mixer',
        rating: 4.9,
        stock: 40,
      },
      
      // Kitchen - Ninja
      {
        id: 43,
        name: 'Ninja Air Fryer',
        price: 129.99,
        category: 'Kitchen',
        brand: 'Ninja',
        image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=300&fit=crop',
        description: 'Multi-function air fryer',
        rating: 4.7,
        stock: 60,
      },
      
      // Fashion - Levi's
      {
        id: 44,
        name: "Levi's 501 Original Jeans",
        price: 89.99,
        category: 'Fashion',
        brand: "Levi's",
        image: 'https://images.unsplash.com/photo-1542272454315-7ad9f8f9e34c?w=400&h=300&fit=crop',
        description: 'Classic straight-fit jeans',
        rating: 4.6,
        stock: 100,
      },
      
      // Fashion - Ray-Ban
      {
        id: 45,
        name: 'Ray-Ban Aviator Sunglasses',
        price: 169.99,
        category: 'Fashion',
        brand: 'Ray-Ban',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
        description: 'Iconic aviator style with UV protection',
        rating: 4.8,
        stock: 75,
      },
      
      // Fashion - The North Face
      {
        id: 46,
        name: 'The North Face Nuptse Jacket',
        price: 299.99,
        category: 'Fashion',
        brand: 'The North Face',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
        description: 'Iconic puffer jacket',
        rating: 4.8,
        stock: 50,
      },
      
      // Baby - Graco
      {
        id: 47,
        name: 'Graco 4Ever DLX Car Seat',
        price: 349.99,
        category: 'Baby & Kids',
        brand: 'Graco',
        image: 'https://images.unsplash.com/photo-1544907842-75d359c1bee0?w=400&h=300&fit=crop',
        description: '10-in-1 convertible car seat',
        rating: 4.7,
        stock: 30,
      },
      
      // Baby - Fisher-Price
      {
        id: 48,
        name: 'Fisher-Price Baby Gym',
        price: 89.99,
        category: 'Baby & Kids',
        brand: 'Fisher-Price',
        image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=400&h=300&fit=crop',
        description: 'Activity gym for babies',
        rating: 4.6,
        stock: 55,
      },
      
      // Sports - Yeti
      {
        id: 49,
        name: 'Yeti Rambler 26oz',
        price: 39.99,
        category: 'Sports',
        brand: 'Yeti',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
        description: 'Insulated stainless steel bottle',
        rating: 4.9,
        stock: 90,
      },
      
      // Sports - Wilson
      {
        id: 50,
        name: 'Wilson Evolution Basketball',
        price: 64.99,
        category: 'Sports',
        brand: 'Wilson',
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
        description: 'Official game basketball',
        rating: 4.8,
        stock: 70,
      },
    ],
    filteredItems: [],
    selectedCategory: 'All',
    searchTerm: '',
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    filterProducts: (state) => {
      let filtered = state.items;
      
      if (state.selectedCategory !== 'All') {
        filtered = filtered.filter(item => item.category === state.selectedCategory);
      }
      
      if (state.searchTerm) {
        filtered = filtered.filter(item =>
          item.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
      }
      
      state.filteredItems = filtered;
    },
    
    initializeFilters: (state) => {
      state.filteredItems = state.items;
    },
  },
});

export const { setSearchTerm, setCategory, filterProducts, initializeFilters } = productSlice.actions;
export default productSlice.reducer;
