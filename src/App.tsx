import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChefHat, 
  Clock, 
  DollarSign, 
  ShoppingBag, 
  Plus, 
  Trash2, 
  Zap, 
  Users, 
  TrendingUp,
  TrendingDown,
  RotateCcw,
  Play,
  Settings as SettingsIcon,
  Volume2,
  VolumeX,
  Languages,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Coffee,
  Beer,
  PlusCircle,
  ShoppingCart,
  Store,
  X,
  Terminal,
  Youtube,
  UtensilsCrossed,
  Flame,
  Download,
} from 'lucide-react';
export type IngredientId = 'meat' | 'bread' | 'lettuce' | 'cheese' | 'potato' | 'bun' | 'bacon' | 'tomato' | 'onion' | 'egg' | 'soda' | 'dough' | 'beans' | 'shrimp' | 'avocado' | 'plate' | 'cup' | 'coffee' | 'fresco_tamarindo' | 'fresco_mango' | 'fresco_jamaica' | 'fresco_horchata' | 'water' | 'loroco' | 'secret_sauce' | 'premium_cheese' | 'tomato_sauce' | 'quesillo' | 'chismol' | 'salsa_picante' | 'elote' | 'sopa_tortilla_mix' | 'maruchan_shrimp' | 'bowl' | 'pot' | 'boiled_water' | 'curtido' | 'oil';

export interface Ingredient {
  id: IngredientId;
  name: string;
  icon: string;
  color: string;
  isUnique?: boolean;
}

export type DishId = 'burger' | 'cheeseburger' | 'fries' | 'salad' | 'steak_sandwich' | 'deluxe_burger' | 'breakfast_burger' | 'blt_sandwich' | 'veggie_delight' | 'big_combo' | 'pupusas' | 'pupusas_chicharron' | 'pupusas_loroco' | 'pupusas_quesillo' | 'pizza' | 'shrimp_cocktail' | 'loaded_fries' | 'avocado_sandwich' | 'cup_coffee' | 'cup_soda' | 'cup_water' | 'cup_tamarindo' | 'cup_mango' | 'cup_jamaica' | 'cup_horchata' | 'tortilla_soup' | 'enchiladas' | 'pastelitos' | 'atole_shuco' | 'empanadas_viento';

export interface Recipe {
  id: DishId;
  name: string;
  ingredients: IngredientId[];
  price: number;
  prepTime: number; // in seconds
}

export interface Customer {
  id: string;
  order: DishId;
  patience: number; // 0 to 1
  maxPatience: number; // seconds
  startTime: number;
}

export type Language = 'es' | 'en';

export interface Translation {
  title: string;
  play: string;
  settings: string;
  shop: string;
  money: string;
  inventory: string;
  kitchen: string;
  pantry2: string;
  beverages: string;
  stove: string;
  collect: string;
  serve: string;
  empty: string;
  gameOver: string;
  tryAgain: string;
  music: string;
  sfx: string;
  language: string;
  close: string;
  budget: string;
  upgrades: string;
  level: string;
  waiting: string;
  prepTable: string;
  build: string;
  clear: string;
  market: string;
  stock: string;
  buy: string;
  outOfStock: string;
}

export const TRANSLATIONS: Record<Language, Translation> = {
  es: {
    title: 'Chef Master',
    play: 'Jugar',
    settings: 'Configuraciones',
    shop: 'Tienda',
    money: 'Dinero',
    inventory: 'Barra',
    kitchen: 'Despensa',
    pantry2: 'Despensa 2',
    beverages: 'Bebidas',
    stove: 'Estufa',
    collect: 'Recoger',
    serve: 'Entregar',
    empty: 'Vacío',
    gameOver: 'Servicio Terminado',
    tryAgain: 'Intentar de Nuevo',
    music: 'Música',
    sfx: 'Efectos de Sonido',
    language: 'Idioma',
    close: 'Cerrar',
    budget: 'Presupuesto',
    upgrades: 'Mejoras del Restaurante',
    level: 'Nivel',
    waiting: 'Esperando clientes...',
    prepTable: 'Mesa de Preparación',
    build: 'Armar Platillo',
    clear: 'Limpiar',
    market: 'Supermercado',
    stock: 'Inventario de Insumos',
    buy: 'Comprar (+10)',
    outOfStock: '¡Sin Existencias!',
  },
  en: {
    title: 'Chef Master',
    play: 'Play',
    settings: 'Settings',
    shop: 'Shop',
    money: 'Money',
    inventory: 'Counter',
    kitchen: 'Pantry',
    pantry2: 'Pantry 2',
    beverages: 'Beverages',
    stove: 'Stove',
    collect: 'Collect',
    serve: 'Serve',
    empty: 'Empty',
    gameOver: 'Service Over',
    tryAgain: 'Try Again',
    music: 'Music',
    sfx: 'Sound Effects',
    language: 'Language',
    close: 'Close',
    budget: 'Budget',
    upgrades: 'Restaurant Upgrades',
    level: 'Level',
    waiting: 'Waiting for customers...',
    prepTable: 'Prep Table',
    build: 'Build Dish',
    clear: 'Clear',
    market: 'Supermarket',
    stock: 'Ingredient Stock',
    buy: 'Buy (+10)',
    outOfStock: 'Out of Stock!',
  }
};

export const INGREDIENTS: Record<IngredientId, Ingredient> = {
  meat: { id: 'meat', name: 'Carne', icon: '🥩', color: 'bg-red-500' },
  bread: { id: 'bread', name: 'Pan', icon: '🍞', color: 'bg-amber-600' },
  lettuce: { id: 'lettuce', name: 'Lechuga', icon: '🥬', color: 'bg-green-500' },
  cheese: { id: 'cheese', name: 'Queso', icon: '🧀', color: 'bg-yellow-400' },
  potato: { id: 'potato', name: 'Papa', icon: '🥔', color: 'bg-yellow-700' },
  bun: { id: 'bun', name: 'Pan de Burger', icon: '🥯', color: 'bg-orange-300' },
  bacon: { id: 'bacon', name: 'Tocino', icon: '🥓', color: 'bg-pink-700' },
  tomato: { id: 'tomato', name: 'Tomate', icon: '🍅', color: 'bg-red-600' },
  onion: { id: 'onion', name: 'Cebolla', icon: '🧅', color: 'bg-purple-300' },
  egg: { id: 'egg', name: 'Huevo', icon: '🍳', color: 'bg-white' },
  soda: { id: 'soda', name: 'Gaseosa', icon: '🥤', color: 'bg-blue-500' },
  dough: { id: 'dough', name: 'Masa', icon: '⚪', color: 'bg-stone-200' },
  beans: { id: 'beans', name: 'Frijoles', icon: '🫘', color: 'bg-stone-800' },
  shrimp: { id: 'shrimp', name: 'Camaron', icon: '🍤', color: 'bg-orange-300' },
  avocado: { id: 'avocado', name: 'Aguacate', icon: '🥑', color: 'bg-green-600' },
  plate: { id: 'plate', name: 'Plato', icon: '🍽️', color: 'bg-slate-200' },
  cup: { id: 'cup', name: 'Vaso', icon: '🥛', color: 'bg-blue-100' },
  coffee: { id: 'coffee', name: 'Café', icon: '☕', color: 'bg-stone-800' },
  fresco_tamarindo: { id: 'fresco_tamarindo', name: 'Tamarindo', icon: '🧋', color: 'bg-orange-800' },
  fresco_mango: { id: 'fresco_mango', name: 'Mango', icon: '🥭', color: 'bg-yellow-500' },
  fresco_jamaica: { id: 'fresco_jamaica', name: 'Jamaica', icon: '🌺', color: 'bg-red-700' },
  fresco_horchata: { id: 'fresco_horchata', name: 'Horchata', icon: '🥛', color: 'bg-stone-100' },
  water: { id: 'water', name: 'Agua', icon: '💧', color: 'bg-blue-400' },
  loroco: { id: 'loroco', name: 'Loroco', icon: '🌿', color: 'bg-green-700', isUnique: true },
  secret_sauce: { id: 'secret_sauce', name: 'Salsa Secreta', icon: '🧉', color: 'bg-red-800', isUnique: true },
  premium_cheese: { id: 'premium_cheese', name: 'Queso Premium', icon: '🧀', color: 'bg-yellow-200', isUnique: true },
  tomato_sauce: { id: 'tomato_sauce', name: 'Salsa de Tomate', icon: '🥫', color: 'bg-red-600', isUnique: true },
  quesillo: { id: 'quesillo', name: 'Quesillo', icon: '🍥', color: 'bg-yellow-100', isUnique: true },
  chismol: { id: 'chismol', name: 'Chismol', icon: '🥗', color: 'bg-green-600', isUnique: true },
  salsa_picante: { id: 'salsa_picante', name: 'Salsa Picante', icon: '🔥', color: 'bg-red-700', isUnique: true },
  elote: { id: 'elote', name: 'Elote', icon: '🌽', color: 'bg-yellow-300', isUnique: true },
  sopa_tortilla_mix: { id: 'sopa_tortilla_mix', name: 'Sobre de Sopa', icon: '🍲', color: 'bg-orange-400', isUnique: true },
  maruchan_shrimp: { id: 'maruchan_shrimp', name: 'Maruchan Camarón', icon: '🍜', color: 'bg-red-400', isUnique: true },
  bowl: { id: 'bowl', name: 'Bowl', icon: '🥣', color: 'bg-stone-300' },
  pot: { id: 'pot', name: 'Olla', icon: '🥘', color: 'bg-stone-500' },
  boiled_water: { id: 'boiled_water', name: 'Agua Hervida', icon: '♨️', color: 'bg-blue-400' },
  curtido: { id: 'curtido', name: 'Curtido', icon: '🥗', color: 'bg-yellow-100', isUnique: true },
  oil: { id: 'oil', name: 'Aceite', icon: '🧴', color: 'bg-yellow-200' },
};

export const RECIPES: Record<DishId, Recipe> = {
  burger: {
    id: 'burger',
    name: 'Hamburguesa Sencilla',
    ingredients: ['plate', 'bun', 'lettuce', 'meat', 'bun'],
    price: 15,
    prepTime: 5,
  },
  cheeseburger: {
    id: 'cheeseburger',
    name: 'Hamburguesa con Queso',
    ingredients: ['plate', 'bun', 'lettuce', 'meat', 'cheese', 'bun'],
    price: 20,
    prepTime: 7,
  },
  deluxe_burger: {
    id: 'deluxe_burger',
    name: 'Hamburguesa Deluxe',
    ingredients: ['plate', 'bun', 'lettuce', 'tomato', 'bacon', 'meat', 'cheese', 'bun'],
    price: 35,
    prepTime: 10,
  },
  breakfast_burger: {
    id: 'breakfast_burger',
    name: 'Burger Desayuno',
    ingredients: ['plate', 'bun', 'meat', 'egg', 'cheese', 'bun'],
    price: 30,
    prepTime: 9,
  },
  blt_sandwich: {
    id: 'blt_sandwich',
    name: 'Sándwich BLT',
    ingredients: ['plate', 'bread', 'lettuce', 'tomato', 'bacon', 'bread'],
    price: 22,
    prepTime: 6,
  },
  veggie_delight: {
    id: 'veggie_delight',
    name: 'Delicia Veggie',
    ingredients: ['plate', 'bread', 'lettuce', 'tomato', 'onion', 'cheese', 'bread'],
    price: 18,
    prepTime: 5,
  },
  fries: {
    id: 'fries',
    name: 'Papas Fritas',
    ingredients: ['plate', 'potato'],
    price: 10,
    prepTime: 4,
  },
  salad: {
    id: 'salad',
    name: 'Ensalada Fresca',
    ingredients: ['plate', 'lettuce', 'cheese', 'tomato', 'onion'],
    price: 15,
    prepTime: 3,
  },
  steak_sandwich: {
    id: 'steak_sandwich',
    name: 'Sándwich de Carne',
    ingredients: ['plate', 'bread', 'lettuce', 'meat', 'cheese', 'onion', 'bread'],
    price: 28,
    prepTime: 8,
  },
  big_combo: {
    id: 'big_combo',
    name: 'Super Combo',
    ingredients: ['plate', 'bun', 'meat', 'cheese', 'potato', 'soda'],
    price: 45,
    prepTime: 12,
  },
  pupusas: {
    id: 'pupusas',
    name: 'Pupusas Tradicionales',
    ingredients: ['plate', 'dough', 'beans', 'cheese', 'chismol'],
    price: 25,
    prepTime: 6,
  },
  pupusas_chicharron: {
    id: 'pupusas_chicharron',
    name: 'Pupusas de Chicharrón',
    ingredients: ['plate', 'bacon', 'dough', 'beans', 'salsa_picante'],
    price: 28,
    prepTime: 7,
  },
  pupusas_loroco: {
    id: 'pupusas_loroco',
    name: 'Pupusas de Loroco',
    ingredients: ['plate', 'dough', 'beans', 'premium_cheese', 'loroco', 'chismol'],
    price: 40,
    prepTime: 8,
  },
  pupusas_quesillo: {
    id: 'pupusas_quesillo',
    name: 'Pupusas de Quesillo',
    ingredients: ['plate', 'dough', 'quesillo', 'chismol', 'salsa_picante'],
    price: 45,
    prepTime: 8,
  },
  pizza: {
    id: 'pizza',
    name: 'Pizza Suprema',
    ingredients: ['plate', 'dough', 'tomato_sauce', 'cheese', 'loroco'],
    price: 75,
    prepTime: 12,
  },
  shrimp_cocktail: {
    id: 'shrimp_cocktail',
    name: 'Coctel de Camaron',
    ingredients: ['plate', 'shrimp', 'tomato', 'onion', 'soda'],
    price: 40,
    prepTime: 8,
  },
  loaded_fries: {
    id: 'loaded_fries',
    name: 'Papas Supremas',
    ingredients: ['plate', 'potato', 'meat', 'cheese', 'bacon'],
    price: 32,
    prepTime: 9,
  },
  avocado_sandwich: {
    id: 'avocado_sandwich',
    name: 'Sándwich de Aguacate',
    ingredients: ['plate', 'bread', 'avocado', 'tomato', 'egg', 'bread'],
    price: 25,
    prepTime: 5,
  },
  cup_coffee: {
    id: 'cup_coffee',
    name: 'Café Caliente',
    ingredients: ['cup', 'coffee'],
    price: 5,
    prepTime: 3,
  },
  cup_soda: {
    id: 'cup_soda',
    name: 'Soda Bien Fría',
    ingredients: ['cup', 'soda'],
    price: 8,
    prepTime: 2,
  },
  cup_water: {
    id: 'cup_water',
    name: 'Agua Fresca',
    ingredients: ['cup', 'water'],
    price: 3,
    prepTime: 1,
  },
  cup_tamarindo: {
    id: 'cup_tamarindo',
    name: 'Fresco de Tamarindo',
    ingredients: ['cup', 'fresco_tamarindo'],
    price: 10,
    prepTime: 4,
  },
  cup_mango: {
    id: 'cup_mango',
    name: 'Fresco de Mango',
    ingredients: ['cup', 'fresco_mango'],
    price: 12,
    prepTime: 4,
  },
  cup_jamaica: {
    id: 'cup_jamaica',
    name: 'Fresco de Jamaica',
    ingredients: ['cup', 'fresco_jamaica'],
    price: 10,
    prepTime: 4,
  },
  cup_horchata: {
    id: 'cup_horchata',
    name: 'Fresco de Horchata',
    ingredients: ['cup', 'fresco_horchata'],
    price: 15,
    prepTime: 5,
  },
  tortilla_soup: {
    id: 'tortilla_soup',
    name: 'Sopa de Tortilla',
    ingredients: ['bowl', 'boiled_water', 'sopa_tortilla_mix', 'dough', 'elote', 'maruchan_shrimp'],
    price: 90,
    prepTime: 15,
  },
  enchiladas: {
    id: 'enchiladas',
    name: 'Enchiladas',
    ingredients: ['plate', 'dough', 'meat', 'egg', 'curtido', 'quesillo'],
    price: 55,
    prepTime: 12,
  },
  pastelitos: {
    id: 'pastelitos',
    name: 'Pastelitos de Carne',
    ingredients: ['plate', 'dough', 'meat', 'potato', 'curtido'],
    price: 45,
    prepTime: 10,
  },
  atole_shuco: {
    id: 'atole_shuco',
    name: 'Atole Shuco',
    ingredients: ['bowl', 'boiled_water', 'beans', 'salsa_picante', 'dough'],
    price: 35,
    prepTime: 8,
  },
  empanadas_viento: {
    id: 'empanadas_viento',
    name: 'Empanadas de Viento',
    ingredients: ['plate', 'dough', 'quesillo', 'oil'],
    price: 30,
    prepTime: 8,
  },
};

// Utils
const cn = (...classes: string[]) => classes.filter(Boolean).join(' ');

// Audio URLs
const BG_MUSIC_URL = 'https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3';
const SFX_COMPLETE = 'https://assets.mixkit.co/sfx/preview/mixkit-coins-handling-1939.mp3';
const SFX_FAIL = 'https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3';
const SFX_BUILD = 'https://assets.mixkit.co/sfx/preview/mixkit-mechanical-clutter-click-alternate-251.mp3';
const SFX_CLEAR = 'https://assets.mixkit.co/sfx/preview/mixkit-dusting-an-object-2402.mp3';
const SFX_COOK_START = 'https://assets.mixkit.co/sfx/preview/mixkit-fire-swoosh-burning-2439.mp3';
const SFX_CLICK = 'https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3';
const SFX_PICKUP = 'https://assets.mixkit.co/sfx/preview/mixkit-quick-positive-video-game-notification-2603.mp3';
const SFX_UPGRADE = 'https://assets.mixkit.co/sfx/preview/mixkit-paying-at-the-till-3142.mp3';
const SFX_MARKET = 'https://assets.mixkit.co/sfx/preview/mixkit-cash-register-purchase-221.mp3';

// Preload SFX map
const sfxCache: Record<string, HTMLAudioElement> = {};
const preloadSfx = () => {
  [SFX_COMPLETE, SFX_FAIL, SFX_BUILD, SFX_CLEAR, SFX_COOK_START, SFX_CLICK, SFX_PICKUP, SFX_UPGRADE, SFX_MARKET].forEach(url => {
    if (!sfxCache[url]) {
      sfxCache[url] = new Audio(url);
      sfxCache[url].load();
    }
  });
};

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover'>('start');
  const [money, setMoney] = useState(0);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [inventory, setInventory] = useState<IngredientId[]>([]);
  const [prepTable, setPrepTable] = useState<IngredientId[]>([]);
  const [cookingItems, setCookingItems] = useState<{ id: string; ingredient: IngredientId; progress: number }[]>([]);
  const [showShop, setShowShop] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [lives, setLives] = useState(3);
  const [servedCount, setServedCount] = useState(0);
  const [shakingCustomerId, setShakingCustomerId] = useState<string | null>(null);
  const [currentStation, setCurrentStation] = useState<'kitchen' | 'beverages' | 'pantry2'>('kitchen');
  const [mobileTab, setMobileTab] = useState<'pantry' | 'stove' | 'prep'>('pantry');
  const [shopTab, setShopTab] = useState<'upgrades' | 'market'>('upgrades');

  const [ingredientStock, setIngredientStock] = useState<Record<IngredientId, number>>(() => {
    const initial: Partial<Record<IngredientId, number>> = {};
    (Object.keys(INGREDIENTS) as IngredientId[]).forEach(id => {
      initial[id] = INGREDIENTS[id].isUnique ? 0 : 50;
    });
    return initial as Record<IngredientId, number>;
  });

  // Settings
  const [language, setLanguage] = useState<Language>('es');
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [sfxToggleCount, setSfxToggleCount] = useState(0);
  const [showDevTools, setShowDevTools] = useState(false);

  // Upgrades
  const [upgrades, setUpgrades] = useState({
    cookingSpeed: 1,
    customerPatience: 1,
    payoutBonus: 0,
    queueSize: 1, // Start with only 1 at a time as requested
    stoveSlots: 4,
    pizzaUnlocked: false,
    tortillaSoupUnlocked: false,
    enchiladasUnlocked: false,
    pastelitosUnlocked: false,
    atoleShucoUnlocked: false,
    empanadasVientoUnlocked: false,
    discount: 0,
  });

  const [pickupNote, setPickupNote] = useState<{ text: string; id: number } | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {
    // Check if running in standalone mode
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true) {
      setIsPWA(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const nextCustomerId = useRef(0);
  const gameLoopRef = useRef<number>(0);
  const audioContext = useRef<HTMLAudioElement | null>(null);

  const t = TRANSLATIONS[language];

  // Audio setup
  useEffect(() => {
    preloadSfx();
    
    if (!audioContext.current) {
      audioContext.current = new Audio(BG_MUSIC_URL);
      audioContext.current.loop = true;
    }
    
    // Update source if changed
    if (audioContext.current.src !== BG_MUSIC_URL) {
      audioContext.current.src = BG_MUSIC_URL;
    }
    
    audioContext.current.volume = 0.4;
    
    if (musicEnabled && audioUnlocked) {
      audioContext.current.play().catch(e => console.log('Music error:', e));
    } else {
      audioContext.current.pause();
    }
  }, [musicEnabled, audioUnlocked]);

  const unlockAudio = useCallback(() => {
    if (audioUnlocked) return;
    
    // Unlock music
    if (audioContext.current) {
      audioContext.current.play()
        .then(() => {
          if (!musicEnabled) audioContext.current?.pause();
          setAudioUnlocked(true);
          console.log("Audio unlocked successfully");
        })
        .catch(e => console.log("Audio unlock failed:", e));
    }

    // Unlock all SFX
    Object.keys(sfxCache).forEach(key => {
      const audio = sfxCache[key];
      audio.play().then(() => {
        audio.pause();
        audio.currentTime = 0;
      }).catch(() => {});
    });
  }, [audioUnlocked, musicEnabled]);

  useEffect(() => {
    const handleGesture = () => unlockAudio();
    window.addEventListener('pointerdown', handleGesture);
    window.addEventListener('keydown', handleGesture);
    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, [unlockAudio]);

  const playSfx = (url: string) => {
    if (sfxEnabled) {
      const sfx = sfxCache[url] || new Audio(url);
      if (sfx) {
        sfx.currentTime = 0;
        sfx.volume = 0.7;
        sfx.play().catch(() => {
          console.log("SFX play blocked - requires user gesture");
          if (!audioUnlocked) unlockAudio();
        });
      }
    }
  };

  const SHOP_ITEMS = [
    { id: 'speed', name: language === 'es' ? 'Fogones Rápidos' : 'Fast Stoves', price: 50, icon: <Zap className="w-5 h-5" />, desc: '+20% speed', level: Math.round((upgrades.cookingSpeed - 1) / 0.2), maxLevel: 5 },
    { id: 'patience', name: language === 'es' ? 'Música Relajante' : 'Relaxing Music', price: 40, icon: <Users className="w-5 h-5" />, desc: '+15% patience', level: Math.round((upgrades.customerPatience - 1) / 0.15), maxLevel: 5 },
    { id: 'profit', name: language === 'es' ? 'Especias Caras' : 'Expensive Spices', price: 60, icon: <TrendingUp className="w-5 h-5" />, desc: '+$2 payout', level: upgrades.payoutBonus / 2, maxLevel: 5 },
    { id: 'savings', name: language === 'es' ? 'Más Ahorro' : 'More Savings', price: 150, icon: <TrendingDown className="w-5 h-5" />, desc: language === 'es' ? '-5% costo ingredientes' : '-5% ingredient cost', level: upgrades.discount > 0 ? 1 : 0, maxLevel: 1 },
    { id: 'slots', name: language === 'es' ? 'Más Hornillas' : 'More Burners', price: 120, icon: <PlusCircle className="w-5 h-5" />, desc: '+1 slot', level: upgrades.stoveSlots - 4, maxLevel: 2 },
    { id: 'pizza', name: language === 'es' ? 'Receta de Pizza' : 'Pizza Recipe', price: 200, icon: <Store className="w-5 h-5" />, desc: 'Unlock Pizza ($75)', level: upgrades.pizzaUnlocked ? 1 : 0, maxLevel: 1 },
    { id: 'tortilla_soup', name: language === 'es' ? 'Receta Sopa Tortilla' : 'Tortilla Soup Recipe', price: 250, icon: <Coffee className="w-5 h-5" />, desc: 'Unlock Sopa ($90)', level: upgrades.tortillaSoupUnlocked ? 1 : 0, maxLevel: 1 },
    { id: 'enchiladas', name: language === 'es' ? 'Receta de Enchiladas' : 'Enchiladas Recipe', price: 180, icon: <UtensilsCrossed className="w-5 h-5" />, desc: 'Unlock Enchiladas ($55)', level: upgrades.enchiladasUnlocked ? 1 : 0, maxLevel: 1 },
    { id: 'pastelitos', name: language === 'es' ? 'Receta de Pastelitos' : 'Pastelitos Recipe', price: 160, icon: <UtensilsCrossed className="w-5 h-5" />, desc: 'Unlock Pastelitos ($45)', level: upgrades.pastelitosUnlocked ? 1 : 0, maxLevel: 1 },
    { id: 'atole_shuco', name: language === 'es' ? 'Receta Atole Shuco' : 'Atole Shuco Recipe', price: 140, icon: <Coffee className="w-5 h-5" />, desc: 'Unlock Shuco ($35)', level: upgrades.atoleShucoUnlocked ? 1 : 0, maxLevel: 1 },
    { id: 'empanadas_viento', name: language === 'es' ? 'Empanadas de Viento' : 'Wind Empanadas Recipe', price: 150, icon: <UtensilsCrossed className="w-5 h-5" />, desc: 'Unlock Empanadas ($30)', level: upgrades.empanadasVientoUnlocked ? 1 : 0, maxLevel: 1 },
  ];

  const startGame = () => {
    unlockAudio();
    playSfx(SFX_BUILD);
    setGameState('playing');
    setMoney(0);
    setCustomers([]);
    setInventory([]);
    setPrepTable([]);
    setCookingItems([]);
    setLives(3);
    setServedCount(0);
    setIngredientStock(() => {
      const initial: Partial<Record<IngredientId, number>> = {};
      (Object.keys(INGREDIENTS) as IngredientId[]).forEach(id => {
        initial[id] = INGREDIENTS[id].isUnique ? 0 : 50;
      });
      return initial as Record<IngredientId, number>;
    });
    nextCustomerId.current = 0;
  };

  const spawnCustomer = useCallback(() => {
    // ONLY 1 CUSTOMER AT A TIME AS REQUESTED
    if (customers.length >= 1) return;

    let dishIds = Object.keys(RECIPES) as DishId[];
    
    // Filter out pizza if not unlocked
    // Filter by unlocked and STOCK
    dishIds = dishIds.filter(dishId => {
      const recipe = RECIPES[dishId];
      // Basic unlocks
      if (dishId === 'pizza' && !upgrades.pizzaUnlocked) return false;
      if (dishId === 'tortilla_soup' && !upgrades.tortillaSoupUnlocked) return false;
      if (dishId === 'enchiladas' && !upgrades.enchiladasUnlocked) return false;
      if (dishId === 'pastelitos' && !upgrades.pastelitosUnlocked) return false;
      if (dishId === 'atole_shuco' && !upgrades.atoleShucoUnlocked) return false;
      if (dishId === 'empanadas_viento' && !upgrades.empanadasVientoUnlocked) return false;

      // Ingredient stock check (must have at least 1 of each required ingredient)
      return recipe.ingredients.every(ingId => {
        // We only check items that consume stock
        if (INGREDIENTS[ingId].isUnique) return true; // Unique pots/plates don't consume stock in the same way usually but let's assume they are available
        return ingredientStock[ingId] > 0;
      });
    });

    if (dishIds.length === 0) return; // No possible dishes to order right now

    const randomDish = dishIds[Math.floor(Math.random() * dishIds.length)];
    const id = `customer-${nextCustomerId.current++}`;
    
    // 1 to 3 minutes as requested: 60s to 180s
    const basePatience = 60 + Math.random() * 120;
    const maxPatience = basePatience * upgrades.customerPatience;

    const newCustomer: Customer = {
      id,
      order: randomDish,
      patience: 1,
      maxPatience,
      startTime: Date.now(),
    };

    setCustomers([newCustomer]);
  }, [customers.length, upgrades.customerPatience]);



  useEffect(() => {
    if (gameState !== 'playing') return;

    const tick = () => {
      setCustomers(prev => {
        const now = Date.now();
        const updated = prev.map(c => {
          const elapsed = (now - c.startTime) / 1000;
          const patience = Math.max(0, 1 - (elapsed / c.maxPatience));
          return { ...c, patience };
        });
        
        const lost = updated.filter(c => c.patience <= 0);
        if (lost.length > 0) {
          playSfx(SFX_FAIL);
          setLives(l => {
            const next = l - lost.length;
            if (next <= 0) setGameState('gameover');
            return Math.max(0, next);
          });
        }

        return updated.filter(c => c.patience > 0);
      });

      // Spawn new customer if list is empty
      if (customers.length === 0) {
        spawnCustomer();
      }

      setCookingItems(prev => prev.map(item => ({
        ...item,
        progress: Math.min(100, item.progress + (1.5 * upgrades.cookingSpeed))
      })));

      gameLoopRef.current = requestAnimationFrame(tick);
    };

    gameLoopRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [gameState, spawnCustomer, customers.length, upgrades.cookingSpeed]);

  const triggerPickupNote = (text: string) => {
    setPickupNote({ text, id: Date.now() });
  };

  const handleCookIngredient = (ingredient: IngredientId) => {
    if (ingredientStock[ingredient] <= 0) {
      playSfx(SFX_FAIL);
      return;
    }

    // Items that don't need cooking go straight to inventory
    const immediateIngredients: IngredientId[] = [
      'plate', 'cup', 'lettuce', 'tomato', 'onion', 'avocado', 'bread', 'bun', 'bowl', 'pot', 
      'sopa_tortilla_mix', 'maruchan_shrimp', 'elote', 'curtido', 'oil',
      // Drinks are now immediate
      'coffee', 'soda', 'water', 'fresco_tamarindo', 'fresco_mango', 'fresco_jamaica', 'fresco_horchata'
    ];
    if (immediateIngredients.includes(ingredient)) {
      setIngredientStock(prev => ({ ...prev, [ingredient]: prev[ingredient] - 1 }));
      setInventory(prev => [...prev, ingredient]);
      playSfx(SFX_PICKUP);
      triggerPickupNote(`"${INGREDIENTS[ingredient].name}" ${language === 'es' ? 'añadido' : 'added'}`);
      return;
    }

    if (cookingItems.length >= upgrades.stoveSlots) return;

    // Cooking Logic for Water -> Boiled Water (Requires Pot)
    let cookingResult = ingredient;
    if (ingredient === 'water') {
      const potIndex = inventory.findIndex(i => i === 'pot');
      if (potIndex === -1) {
        playSfx(SFX_FAIL);
        return;
      }
      // Consume pot
      setInventory(prev => {
        const next = [...prev];
        next.splice(potIndex, 1);
        return next;
      });
      cookingResult = 'boiled_water';
    }

    setIngredientStock(prev => ({ ...prev, [ingredient]: prev[ingredient] - 1 }));
    setCookingItems(prev => [...prev, {
      id: Math.random().toString(36),
      ingredient: cookingResult,
      progress: 0
    }]);
    playSfx(SFX_COOK_START);
    triggerPickupNote(`"${INGREDIENTS[ingredient].name}" ${language === 'es' ? 'al fuego' : 'cooking'}`);
  };

  const collectIngredient = (id: string, ingredient: IngredientId) => {
    setCookingItems(prev => prev.filter(i => i.id !== id));
    setInventory(prev => [...prev, ingredient]);
    playSfx(SFX_PICKUP);
    triggerPickupNote(`"${INGREDIENTS[ingredient].name}" ${language === 'es' ? 'listo' : 'ready'}`);
  };

  const addToPrepTable = (ingredient: IngredientId, index: number) => {
    setPrepTable(prev => [...prev, ingredient]);
    setInventory(prev => {
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
    playSfx(SFX_BUILD);
  };

  const clearPrepTable = () => {
    setPrepTable([]);
    playSfx(SFX_CLEAR);
  };

  const removeFromPrepTable = (index: number) => {
    const ingredient = prepTable[index];
    setPrepTable(prev => prev.filter((_, i) => i !== index));
    setInventory(prev => [...prev, ingredient]);
    playSfx(SFX_PICKUP);
  };

  const serveCustomer = (customerId: string) => {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) return;

    const recipe = RECIPES[customer.order];
    
    // Strict order matching
    const matches = prepTable.length === recipe.ingredients.length && 
                    prepTable.every((ing, idx) => ing === recipe.ingredients[idx]);

    if (matches) {
      setPrepTable([]);
      setMoney(prev => prev + recipe.price + upgrades.payoutBonus);
      setServedCount(prev => prev + 1);
      setCustomers(prev => prev.filter(c => c.id !== customerId));
      playSfx(SFX_COMPLETE);
    } else {
      playSfx(SFX_FAIL);
      setShakingCustomerId(customerId);
      setTimeout(() => setShakingCustomerId(null), 500);
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const skipOrder = (customerId: string) => {
    setCustomers(prev => prev.filter(c => c.id !== customerId));
    setMoney(m => Math.max(0, m - 5)); // Penalty for skipping
    playSfx(SFX_FAIL);
  };

  const buyUpgrade = (id: string) => {
    const item = SHOP_ITEMS.find(i => i.id === id);
    if (!item || money < item.price || item.level >= item.maxLevel) return;
    
    setMoney(prev => prev - item.price);
    setUpgrades(prev => {
      switch (id) {
        case 'speed': return { ...prev, cookingSpeed: prev.cookingSpeed + 0.2 };
        case 'patience': return { ...prev, customerPatience: prev.customerPatience + 0.15 };
        case 'profit': return { ...prev, payoutBonus: prev.payoutBonus + 2 };
        case 'slots': return { ...prev, stoveSlots: prev.stoveSlots + 1 };
        case 'pizza': 
          setIngredientStock(s => ({ ...s, tomato_sauce: s.tomato_sauce + 10, cheese: s.cheese + 10, loroco: s.loroco + 10 }));
          return { ...prev, pizzaUnlocked: true };
        case 'tortilla_soup':
          setIngredientStock(s => ({ ...s, sopa_tortilla_mix: s.sopa_tortilla_mix + 10, maruchan_shrimp: s.maruchan_shrimp + 10, elote: s.elote + 10, bowl: s.bowl + 10 }));
          return { ...prev, tortillaSoupUnlocked: true };
        case 'enchiladas':
          setIngredientStock(s => ({ ...s, curtido: s.curtido + 10, dough: s.dough + 10, meat: s.meat + 10, egg: s.egg + 10 }));
          return { ...prev, enchiladasUnlocked: true };
        case 'pastelitos':
          setIngredientStock(s => ({ ...s, curtido: s.curtido + 10, dough: s.dough + 10, meat: s.meat + 10, potato: s.potato + 10 }));
          return { ...prev, pastelitosUnlocked: true };
        case 'atole_shuco':
          setIngredientStock(s => ({ ...s, beans: s.beans + 10, dough: s.dough + 10, salsa_picante: s.salsa_picante + 10, bowl: s.bowl + 10 }));
          return { ...prev, atoleShucoUnlocked: true };
        case 'empanadas_viento':
          setIngredientStock(s => ({ ...s, oil: s.oil + 10, dough: s.dough + 10, quesillo: s.quesillo + 10 }));
          return { ...prev, empanadasVientoUnlocked: true };
        case 'savings': return { ...prev, discount: 0.05 };
        default: return prev;
      }
    });
    playSfx(SFX_UPGRADE);
  };

  const buyStock = (id: IngredientId, price: number) => {
    const finalPrice = Math.floor(price * (1 - upgrades.discount));
    if (money < finalPrice) return;
    setMoney(prev => prev - finalPrice);
    setIngredientStock(prev => ({
      ...prev,
      [id]: prev[id] + 10
    }));
    playSfx(SFX_MARKET);
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans p-2 sm:p-4 flex flex-col gap-2 sm:gap-4 overflow-hidden select-none">
      
      {/* PWA Mandatory Install Overlay */}
      {!isPWA && (
        <div className="fixed inset-0 z-[1000] bg-stone-950 flex flex-col items-center justify-center p-8 text-center ring-inset ring-8 ring-orange-500/20">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md w-full"
          >
            <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(220,38,38,0.5)] animate-bounce">
              <Download className="text-white w-12 h-12" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight uppercase italic tracking-tighter">
              {language === 'es' ? '¡Alto ahí, Cocinero!' : 'STOP, CHEF!'}
            </h2>
            <p className="text-stone-400 text-xl mb-10 leading-relaxed font-medium">
              {language === 'es' 
                ? 'Para que "Bubble Battle" se vea nítido y sin barras de búsqueda, debes instalar la Web App en tu dispositivo.' 
                : 'To make "Bubble Battle" look sharp and without search bars, you must install the Web App on your device.'}
            </p>
            
            {deferredPrompt ? (
              <button 
                onClick={handleInstall}
                className="w-full flex items-center justify-center gap-4 px-8 py-6 bg-orange-500 hover:bg-orange-400 text-white font-extrabold rounded-3xl text-2xl shadow-2xl transition-all active:scale-95 border-b-8 border-orange-700 hover:border-b-4 hover:translate-y-1"
              >
                <Download className="w-8 h-8" />
                {language === 'es' ? 'INSTALAR JUEGO' : 'INSTALL GAME'}
              </button>
            ) : (
              <div className="bg-stone-900 border-2 border-dashed border-stone-700 p-6 rounded-3xl">
                <p className="text-orange-500 font-bold mb-2">
                  {language === 'es' ? '⚙️ CONFIGURACIÓN MANUAL' : '⚙️ MANUAL SETUP'}
                </p>
                <p className="text-stone-500 text-sm italic">
                  {language === 'es' 
                    ? 'Toca el ícono de "Compartir" o los "Tres puntos" en tu navegador y selecciona "Añadir a pantalla de inicio" o "Instalar App".' 
                    : 'Tap the "Share" icon or "Three dots" in your browser and select "Add to Home Screen" or "Install App".'}
                </p>
                <button 
                  onClick={() => setIsPWA(true)} 
                  className="mt-6 w-full py-4 bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold rounded-2xl transition-colors border border-stone-700"
                >
                  {language === 'es' ? 'CONTINUAR SIN INSTALAR' : 'CONTINUE WITHOUT INSTALL'}
                </button>
              </div>
            )}
            
            <button 
              onClick={() => setIsPWA(true)} 
              className="mt-4 text-[10px] text-stone-700 uppercase tracking-widest hover:text-stone-500 transition-colors"
            >
              {language === 'es' ? 'Ya lo instalé, déjame entrar' : 'I already installed it, let me in'}
            </button>
            
            <p className="mt-12 text-stone-700 text-xs font-mono uppercase tracking-[0.2em]">
              Backspace Studio Games • Sonsonate, SV
            </p>
          </motion.div>
        </div>
      )}

      {/* Header during gameplay */}
      {gameState !== 'start' && (
        <header className="flex justify-between items-center bg-stone-800 p-3 md:p-4 rounded-2xl border border-stone-700 shadow-xl z-20">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="p-1.5 md:p-2 bg-orange-500 rounded-xl shadow-lg">
              <ChefHat className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h1 className="text-lg md:text-2xl font-black tracking-tighter uppercase italic">{t.title}</h1>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-1 bg-red-900/30 px-3 py-1.5 rounded-full border border-red-900/50">
              {[...Array(3)].map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all duration-500",
                    i < lives ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" : "bg-stone-700"
                  )} 
                />
              ))}
            </div>

            <div className="flex items-center gap-2 bg-stone-900 px-3 md:px-4 py-2 rounded-xl border border-stone-700">
              <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
              <span className="text-lg md:text-xl font-mono font-bold text-green-400 leading-none">{money}</span>
            </div>
            
            <button 
              onClick={() => {
                setShowShop(true);
                playSfx(SFX_CLICK);
              }}
              className="p-3 md:p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg active:scale-90 relative"
              aria-label="Shop"
            >
              <ShoppingBag className="w-6 h-6" />
              {money >= 40 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-stone-800 animate-pulse flex items-center justify-center text-[8px] font-bold">!</span>
              )}
            </button>

            <button 
              onClick={() => {
                setShowSettings(true);
                playSfx(SFX_CLICK);
              }}
              className="p-3 md:p-3 bg-stone-700 hover:bg-stone-600 text-white rounded-xl transition-all active:scale-90"
              aria-label="Settings"
            >
              <SettingsIcon className="w-6 h-6" />
            </button>
          </div>
        </header>
      )}

      {/* Main Menu */}
      {gameState === 'start' && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 md:gap-8 relative text-center">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 bg-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-3 md:mb-6 shadow-2xl shadow-orange-900/40">
              <ChefHat className="text-white w-12 h-12 md:w-16 md:h-16" />
            </div>
            <h2 className="text-6xl md:text-7xl font-extrabold mb-2 md:mb-4 bg-gradient-to-br from-orange-400 to-red-600 bg-clip-text text-transparent">
              {t.title}
            </h2>
            <p className="text-stone-400 max-w-md mx-auto text-base md:text-lg">
              {language === 'es' 
                ? 'El simulador de cocina más adictivo de El Salvador.' 
                : 'The most addictive cooking simulator in El Salvador.'}
            </p>
          </motion.div>

          <div className="flex flex-col gap-4 w-full max-w-sm">
            <button 
              onClick={startGame}
              className="group flex items-center justify-center gap-3 px-8 py-5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-2xl text-2xl shadow-xl shadow-orange-900/20 transition-all hover:scale-105 active:scale-95"
            >
              <Play className="fill-current w-6 h-6" />
              {t.play}
            </button>
            {deferredPrompt && (
              <button 
                onClick={handleInstall}
                className="group flex items-center justify-center gap-3 px-8 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl text-xl border border-blue-700 transition-all hover:scale-105 active:scale-95"
              >
                <Download className="w-6 h-6" />
                {language === 'es' ? 'INSTALAR JUEGO' : 'INSTALL GAME'}
              </button>
            )}
            <button 
              onClick={() => {
                setShowSettings(true);
                playSfx(SFX_CLICK);
              }}
              className="group flex items-center justify-center gap-3 px-8 py-5 bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold rounded-2xl text-xl border border-stone-700 transition-all hover:scale-105"
            >
              <SettingsIcon className="w-6 h-6" />
              {t.settings}
            </button>
          </div>

          <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 flex flex-col gap-2">
            <a 
              href="https://youtube.com/@konke-dev?si=ES-1XbWMNL9DYxL3" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold text-xs shadow-lg transition-all hover:scale-105 active:scale-95 group"
            >
              <Youtube size={16} className="group-hover:animate-pulse" />
              {language === 'es' ? '¡Sígueme en mis redes!' : 'Follow my socials!'}
            </a>
            <div className="text-stone-600 text-[10px] font-mono uppercase tracking-widest pl-1">
              V1.2.0 - BY ANDRÉS (BACKSPACE STUDIO GAMES)
            </div>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {gameState === 'gameover' && (
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <h2 className="text-6xl font-extrabold mb-4 text-red-500 uppercase italic tracking-tighter">{t.gameOver}</h2>
            <p className="text-stone-400 mb-8 text-xl">{language === 'es' ? 'Demasiados clientes se fueron insatisfechos.' : 'Too many customers left unsatisfied.'}</p>
            
            <div className="grid grid-cols-2 gap-6 max-w-md mx-auto mb-10">
              <div className="bg-stone-800 p-6 rounded-3xl border border-stone-700 shadow-2xl">
                <div className="text-stone-500 text-sm uppercase tracking-widest mb-1">{t.money}</div>
                <div className="text-4xl font-black text-green-400 font-mono">${money}</div>
              </div>
              <div className="bg-stone-800 p-6 rounded-3xl border border-stone-700 shadow-2xl">
                <div className="text-stone-500 text-sm uppercase tracking-widest mb-1">Total</div>
                <div className="text-4xl font-black text-blue-400 font-mono">{servedCount}</div>
              </div>
            </div>
          </motion.div>
          <button 
            onClick={startGame}
            className="group flex items-center gap-3 px-10 py-5 bg-stone-100 hover:bg-white text-stone-900 font-extrabold rounded-3xl text-2xl shadow-xl transition-all hover:scale-110"
          >
            <RotateCcw className="w-8 h-8" />
            {t.tryAgain}
          </button>

          <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 flex flex-col gap-2">
            <a 
              href="https://youtube.com/@konke-dev?si=ES-1XbWMNL9DYxL3" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold text-xs shadow-lg transition-all hover:scale-105 active:scale-95 group"
            >
              <Youtube size={16} className="group-hover:animate-pulse" />
              {language === 'es' ? '¡Sígueme en mis redes!' : 'Follow my socials!'}
            </a>
          </div>
        </div>
      )}

      {/* Gameplay Area */}
      {gameState === 'playing' && (
        <main className="flex-1 flex flex-col gap-3 overflow-hidden relative">
          {/* Orders Section (Sticky / Top) */}
          <section className="h-44 md:h-56 flex items-center justify-center shrink-0 px-2">
            <AnimatePresence mode="wait">
              {customers.length > 0 ? (
                customers.map((customer) => (
                  <motion.div
                    key={customer.id}
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ 
                      x: 0, 
                      opacity: 1,
                      ...(shakingCustomerId === customer.id ? { x: [0, -10, 10, -10, 10, 0] } : {})
                    }}
                    transition={{
                      x: shakingCustomerId === customer.id 
                        ? { duration: 0.4, times: [0, 0.2, 0.4, 0.6, 0.8, 1] } 
                        : { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 }
                    }}
                    exit={{ x: -300, opacity: 0 }}
                    className="w-full max-w-md bg-stone-800 rounded-3xl p-4 md:p-6 border-b-8 border border-stone-700 flex flex-col gap-2 md:gap-4 relative shadow-2xl mx-auto"
                  >
                    <div className="absolute top-0 left-0 h-2 bg-stone-700 w-full overflow-hidden rounded-t-3xl">
                      <motion.div 
                        className={cn(
                          "h-full transition-colors",
                          customer.patience > 0.6 ? "bg-green-500" : customer.patience > 0.3 ? "bg-yellow-500" : "bg-red-500"
                        )}
                        style={{ width: `${customer.patience * 100}%` }}
                      />
                    </div>
                    
                    <div className="flex justify-between items-center mt-1">
                      <div className="text-orange-500 font-black italic tracking-widest uppercase text-[10px] md:text-sm">Próxima Orden</div>
                      <div className="flex items-center gap-2 text-[10px] md:text-sm font-mono text-stone-400 bg-stone-900 px-2 md:px-3 py-0.5 md:py-1 rounded-full border border-stone-700">
                        <Clock className="w-3 h-3 md:w-4 md:h-4 text-orange-400" />
                        {Math.floor(customer.patience * customer.maxPatience / 60)}:
                        {String(Math.floor((customer.patience * customer.maxPatience) % 60)).padStart(2, '0')}
                      </div>
                    </div>
                    
                    <h3 className="text-xl md:text-3xl font-extrabold truncate">{RECIPES[customer.order].name}</h3>
                    
                    <div className="flex items-center gap-1.5 md:gap-2 overflow-x-auto scrollbar-hide">
                      {RECIPES[customer.order].ingredients.map((ing, idx) => {
                        const hasIt = prepTable.includes(ing);
                        return (
                          <div 
                            key={idx}
                            className={cn(
                              "w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center text-xl md:text-2xl border-2 transition-all shrink-0 relative",
                              hasIt ? "bg-green-500/20 border-green-500 scale-105" : "bg-stone-900 border-stone-700 grayscale opacity-40 shadow-inner"
                            )}
                          >
                            {INGREDIENTS[ing].icon}
                            {hasIt && <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5"><CheckCircle2 size={10} className="text-white" /></div>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex gap-2 mt-1 md:mt-2">
                      <button 
                        onClick={() => serveCustomer(customer.id)}
                        className="flex-1 py-3 md:py-4 bg-orange-500 hover:bg-orange-400 disabled:bg-stone-700 disabled:opacity-50 text-white transition-all text-lg md:text-xl font-black rounded-xl md:rounded-2xl flex items-center justify-center gap-2 md:gap-3 shadow-lg shadow-orange-900/20"
                        disabled={!(() => {
                          const recipe = RECIPES[customer.order];
                          return prepTable.length === recipe.ingredients.length && 
                                 prepTable.every((ing, idx) => ing === recipe.ingredients[idx]);
                        })()}
                      >
                        {t.serve} <span className="text-orange-200 opacity-80 font-mono">${RECIPES[customer.order].price + upgrades.payoutBonus}</span>
                      </button>
                      <button
                        onClick={() => skipOrder(customer.id)}
                        className="px-4 py-3 md:py-4 bg-red-900/30 hover:bg-red-900/50 text-red-500 rounded-xl md:rounded-2xl border border-red-800/30 transition-all active:scale-90 flex items-center justify-center"
                        title={language === 'es' ? 'Saltar pedido (-$5)' : 'Skip order (-$5)'}
                      >
                        <X size={24} />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-stone-600 animate-pulse font-bold tracking-widest text-center px-4">{t.waiting}</div>
              )}
            </AnimatePresence>
          </section>

          {/* Pickup Notification */}
          <AnimatePresence>
            {pickupNote && (
              <motion.div
                key={pickupNote.id}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onAnimationComplete={() => setTimeout(() => setPickupNote(null), 1000)}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none"
              >
                <div className="bg-orange-500 text-white px-6 py-3 rounded-2xl font-black text-xl shadow-2xl border-4 border-white flex items-center gap-3">
                  <CheckCircle2 /> {pickupNote.text}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tabbed Stations (Adaptive Layout) */}
          <div className="flex-1 flex flex-col overflow-hidden px-2 pb-2">
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <div className="h-full flex flex-col">
                  {/* Grid layout for Desktop (lg+), Tabbed for Mobile/Tablet (<lg) */}
                  <div className="hidden lg:grid grid-cols-4 gap-4 h-full overflow-hidden pb-4">
                    <StationPantry t={t} currentStation={currentStation} setCurrentStation={setCurrentStation} handleCookIngredient={handleCookIngredient} ingredientStock={ingredientStock} />
                    <StationStove t={t} cookingItems={cookingItems} collectIngredient={collectIngredient} stoveSlots={upgrades.stoveSlots} />
                    <StationInventory t={t} inventory={inventory} setInventory={setInventory} addToPrepTable={addToPrepTable} />
                    <StationPrepTable t={t} prepTable={prepTable} clearPrepTable={clearPrepTable} customers={customers} removeFromPrepTable={removeFromPrepTable} />
                  </div>

                  <div className="lg:hidden h-full">
                    {mobileTab === 'pantry' && (
                      <motion.div key="pantry" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="h-full">
                        <StationPantry t={t} currentStation={currentStation} setCurrentStation={setCurrentStation} handleCookIngredient={handleCookIngredient} ingredientStock={ingredientStock} />
                      </motion.div>
                    )}
                    {mobileTab === 'stove' && (
                      <motion.div key="stove" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="h-full">
                        <StationStove t={t} cookingItems={cookingItems} collectIngredient={collectIngredient} stoveSlots={upgrades.stoveSlots} />
                      </motion.div>
                    )}
                    {mobileTab === 'prep' && (
                      <motion.div key="prep" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="h-full flex flex-col gap-3">
                        <div className="flex-1 min-h-0"><StationInventory t={t} inventory={inventory} setInventory={setInventory} addToPrepTable={addToPrepTable} /></div>
                        <div className="flex-1 min-h-0"><StationPrepTable t={t} prepTable={prepTable} clearPrepTable={clearPrepTable} customers={customers} removeFromPrepTable={removeFromPrepTable} /></div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </AnimatePresence>
            </div>

            {/* Bottom Navigation for Mobile (<lg) */}
            <nav className="h-20 bg-stone-800 border-t border-stone-700 flex items-center justify-around px-2 shrink-0 rounded-t-[2.5rem] shadow-[0_-15px_30px_rgba(0,0,0,0.5)] lg:hidden relative">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-20 h-1 bg-orange-500 rounded-full blur-[2px] opacity-20" />
              <MobileNavBtn 
                active={mobileTab === 'pantry'} 
                onClick={() => {
                  setMobileTab('pantry');
                  playSfx(SFX_CLICK);
                }} 
                icon={<ChefHat />} 
                label={t.kitchen} 
              />
              <MobileNavBtn 
                active={mobileTab === 'stove'} 
                onClick={() => {
                  setMobileTab('stove');
                  playSfx(SFX_CLICK);
                }} 
                icon={<Zap />} 
                label={t.stove} 
              />
              <MobileNavBtn 
                active={mobileTab === 'prep'} 
                onClick={() => {
                  setMobileTab('prep');
                  playSfx(SFX_CLICK);
                }} 
                icon={<PlusCircle />} 
                label={t.prepTable} 
              />
            </nav>
          </div>
        </main>
      )}

      {/* Shop Modal */}
      <AnimatePresence>
        {showShop && (
          <Modal title={shopTab === 'upgrades' ? t.upgrades : t.market} onClose={() => setShowShop(false)}>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4 sticky top-0 z-10 bg-stone-800 pb-4">
                <div className="flex items-center gap-3 text-green-400 font-mono text-2xl font-bold p-3 bg-stone-900/50 rounded-2xl flex-1 border border-green-900/20 shadow-inner">
                  <DollarSign className="w-6 h-6" /> ${money}
                </div>
                <div className="flex gap-2 bg-stone-900 p-1.5 rounded-2xl border border-stone-700">
                  <button 
                    onClick={() => {
                      setShopTab('upgrades');
                      playSfx(SFX_CLICK);
                    }}
                    className={cn(
                      "p-3 rounded-xl transition-all",
                      shopTab === 'upgrades' ? "bg-orange-500 text-white shadow-lg" : "text-stone-500 hover:text-stone-300"
                    )}
                  >
                    <TrendingUp size={24} />
                  </button>
                  <button 
                    onClick={() => {
                      setShopTab('market');
                      playSfx(SFX_CLICK);
                    }}
                    className={cn(
                      "p-3 rounded-xl transition-all",
                      shopTab === 'market' ? "bg-blue-600 text-white shadow-lg" : "text-stone-500 hover:text-stone-300"
                    )}
                  >
                    <ShoppingCart size={24} />
                  </button>
                </div>
              </div>

              {shopTab === 'upgrades' ? (
                <div className="flex flex-col gap-3">
                  {SHOP_ITEMS.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-stone-900/50 rounded-3xl border border-stone-700 group hover:border-orange-500/30 transition-all">
                      <div className="w-12 h-12 rounded-2xl bg-stone-800 flex items-center justify-center text-orange-500 shadow-inner">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-black text-sm md:text-base flex items-center gap-2">
                          {item.name}
                          <span className="text-[10px] bg-stone-800 px-2 py-0.5 rounded-full text-stone-500 uppercase tracking-widest">{t.level} {item.level}</span>
                        </div>
                        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">{item.desc}</div>
                      </div>
                      <button
                        onClick={() => buyUpgrade(item.id)}
                        disabled={money < item.price || item.level >= item.maxLevel}
                        className={cn(
                          "px-4 py-2 text-white font-black rounded-xl shadow-lg transition-all active:scale-95",
                          item.level >= item.maxLevel ? "bg-stone-700 opacity-50" : "bg-orange-600 hover:bg-orange-500 disabled:opacity-20"
                        )}
                      >
                        {item.level >= item.maxLevel ? 'MAX' : `$${item.price}`}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500 mt-2 mb-1 px-2">{t.stock}</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {(Object.keys(INGREDIENTS) as IngredientId[]).map(id => {
                      const ing = INGREDIENTS[id];
                      const basePrice = ing.isUnique ? 25 : 10;
                      const finalPrice = Math.floor(basePrice * (1 - upgrades.discount));
                      return (
                        <div key={id} className="flex items-center gap-4 p-3 bg-stone-900/50 rounded-2xl border border-stone-700">
                          <div className="w-10 h-10 rounded-xl bg-stone-800 flex items-center justify-center text-2xl shadow-inner">
                            {ing.icon}
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-sm flex items-center gap-2">
                              {ing.name}
                              {ing.isUnique && <span className="text-[8px] bg-blue-900/40 text-blue-400 px-1.5 py-0.5 rounded-md uppercase tracking-tighter">Único</span>}
                            </div>
                            <div className="text-[10px] font-mono text-stone-400">Existencias: <span className={cn(ingredientStock[id] < 10 ? "text-red-400 font-black" : "text-green-400")}>{ingredientStock[id]}</span></div>
                          </div>
                          <button
                            onClick={() => buyStock(id, basePrice)}
                            disabled={money < finalPrice}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-20 text-white font-black rounded-xl text-xs transition-all active:scale-95 whitespace-nowrap"
                          >
                            ${finalPrice} {t.buy}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Dev Tools Modal */}
      <AnimatePresence>
        {showDevTools && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-stone-900 border-2 border-red-500 rounded-[2rem] p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black text-red-500 flex items-center gap-2">
                  <Terminal className="w-6 h-6" /> DEV-TOOLS
                </h2>
                <button onClick={() => setShowDevTools(false)} className="p-2 hover:bg-stone-800 rounded-full text-stone-500">
                  <X />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-stone-800 rounded-2xl border border-stone-700">
                  <label className="text-xs font-bold text-stone-500 uppercase mb-2 block">Economy</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setMoney(999999)} className="p-3 bg-green-900/30 hover:bg-green-900/50 text-green-400 rounded-xl font-bold border border-green-800 transition-all">+$999k</button>
                    <button onClick={() => setMoney(0)} className="p-3 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded-xl font-bold border border-red-800 transition-all">Reset $0</button>
                  </div>
                </div>

                <div className="p-4 bg-stone-800 rounded-2xl border border-stone-700">
                  <label className="text-xs font-bold text-stone-500 uppercase mb-2 block">Unlocks</label>
                  <button 
                    onClick={() => setUpgrades({
                      cookingSpeed: 2.0,
                      customerPatience: 2.0,
                      payoutBonus: 20,
                      queueSize: 1,
                      stoveSlots: 6,
                      pizzaUnlocked: true,
                      tortillaSoupUnlocked: true,
                      enchiladasUnlocked: true,
                      pastelitosUnlocked: true,
                      atoleShucoUnlocked: true,
                      empanadasVientoUnlocked: true,
                      discount: 0.05,
                    })}
                    className="w-full p-3 bg-blue-900/30 hover:bg-blue-900/50 text-blue-400 rounded-xl font-bold border border-blue-800 transition-all"
                  >
                    Unlock All Upgrades
                  </button>
                </div>

                <div className="p-4 bg-stone-800 rounded-2xl border border-stone-700">
                  <label className="text-xs font-bold text-stone-500 uppercase mb-2 block">Game Control</label>
                  <button 
                    onClick={() => {
                      setLives(3);
                      setServedCount(0);
                      setCustomers([]);
                      setGameState('playing');
                      setShowDevTools(false);
                    }}
                    className="w-full p-3 bg-orange-900/30 hover:bg-orange-900/50 text-orange-400 rounded-xl font-bold border border-orange-800 transition-all"
                  >
                    Hard Reset Match
                  </button>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-[10px] text-stone-600 font-mono italic">"With great power comes great debugging responsibility"</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showSettings && (
          <Modal title={t.settings} onClose={() => setShowSettings(false)}>
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between p-6 bg-stone-900 rounded-3xl border border-stone-700">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-orange-500">
                    <Play />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{language === 'es' ? 'Probar Audio' : 'Test Audio'}</span>
                    <span className="text-xs text-stone-500">{audioUnlocked ? '✓ Unlocked' : 'Locked'}</span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    unlockAudio();
                    playSfx(SFX_COMPLETE);
                  }}
                  className="px-6 py-2 bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold rounded-xl border border-stone-700 transition-all active:scale-95"
                >
                  {language === 'es' ? 'Probar' : 'Test'}
                </button>
              </div>

              <div className="flex items-center justify-between p-6 bg-stone-900 rounded-3xl border border-stone-700">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-blue-500">
                    <Volume2 />
                  </div>
                  <span className="font-bold text-lg">{t.music}</span>
                </div>
                <button 
                  onClick={() => {
                    setMusicEnabled(!musicEnabled);
                    if (!musicEnabled) audioContext.current?.pause();
                    else unlockAudio();
                  }}
                  className={cn(
                    "w-16 h-8 rounded-full p-1 transition-all duration-300",
                    musicEnabled ? "bg-green-600" : "bg-stone-700"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 bg-white rounded-full transition-all duration-300",
                    musicEnabled ? "translate-x-8" : "translate-x-0"
                  )} />
                </button>
              </div>

              <div className="flex items-center justify-between p-6 bg-stone-900 rounded-3xl border border-stone-700">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-yellow-500">
                    <Zap />
                  </div>
                  <span className="font-bold text-lg">{t.sfx}</span>
                </div>
                <button 
                  onClick={() => {
                    setSfxEnabled(!sfxEnabled);
                    playSfx(SFX_CLICK);
                    setSfxToggleCount(prev => {
                      const newCount = prev + 1;
                      if (newCount >= 10) {
                        setShowDevTools(true);
                        return 0;
                      }
                      return newCount;
                    });
                  }}
                  className={cn(
                    "w-16 h-8 rounded-full p-1 transition-all duration-300",
                    sfxEnabled ? "bg-green-600" : "bg-stone-700"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 bg-white rounded-full transition-all duration-300",
                    sfxEnabled ? "translate-x-8" : "translate-x-0"
                  )} />
                </button>
              </div>

              <div className="flex items-center justify-between p-6 bg-stone-900 rounded-3xl border border-stone-700">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-purple-500">
                    <Languages />
                  </div>
                  <span className="font-bold text-lg">{t.language}</span>
                </div>
                <div className="flex gap-2 bg-stone-800 p-1 rounded-2xl">
                  {(['es', 'en'] as Language[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        playSfx(SFX_CLICK);
                      }}
                      className={cn(
                        "px-4 py-2 rounded-xl font-black text-sm transition-all",
                        language === lang ? "bg-orange-500 text-white" : "text-stone-500 hover:text-stone-300"
                      )}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

function Modal({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-stone-800 w-full max-w-lg rounded-[40px] border border-stone-700 shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        <div className="p-8 border-b border-stone-700 flex justify-between items-center">
          <h2 className="text-3xl font-black tracking-tighter uppercase italic">{title}</h2>
          <button 
            onClick={onClose}
            className="p-3 bg-stone-900 hover:bg-stone-700 rounded-2xl transition-colors"
          >
            <Plus className="rotate-45 w-6 h-6" />
          </button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto scrollbar-hide">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

// STATION HELPER COMPONENTS
function StationPantry({ t, currentStation, setCurrentStation, handleCookIngredient, ingredientStock }: any) {
  const stations: ('kitchen' | 'pantry2' | 'beverages')[] = ['kitchen', 'pantry2', 'beverages'];
  const currentIndex = stations.indexOf(currentStation);

  const rotateStation = (dir: number) => {
    const nextIndex = (currentIndex + dir + stations.length) % stations.length;
    setCurrentStation(stations[nextIndex]);
  };

  return (
    <div className="bg-stone-800/60 rounded-3xl p-4 md:p-6 border border-stone-700 flex flex-col gap-4 relative overflow-hidden h-full">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tighter text-stone-400">
          {currentStation === 'kitchen' && <><ChefHat className="text-orange-500" /> {t.kitchen}</>}
          {currentStation === 'pantry2' && <><ShoppingCart className="text-green-500" /> {t.pantry2}</>}
          {currentStation === 'beverages' && <><Coffee className="text-blue-500" /> {t.beverages}</>}
        </h3>
        
        <div className="flex gap-2 shrink-0">
          <button 
            onClick={() => rotateStation(-1)}
            className="p-2 rounded-xl transition-all shadow-md active:scale-90 bg-stone-700 text-stone-400 hover:bg-stone-600"
          >
            <ArrowLeft size={16} />
          </button>
          <button 
            onClick={() => rotateStation(1)}
            className="p-2 rounded-xl transition-all shadow-md active:scale-90 bg-stone-700 text-stone-400 hover:bg-stone-600"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-2 flex-1 overflow-y-auto pr-1 scrollbar-hide content-start pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStation}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="grid grid-cols-2 gap-2 w-full col-span-2"
          >
            {(() => {
              let ingredients: IngredientId[] = [];
              if (currentStation === 'kitchen') {
                ingredients = ['plate', 'bun', 'bread', 'meat', 'cheese', 'lettuce', 'tomato', 'onion', 'bacon', 'potato', 'dough', 'beans', 'egg', 'avocado'];
              } else if (currentStation === 'pantry2') {
                ingredients = ['loroco', 'premium_cheese', 'secret_sauce', 'tomato_sauce', 'quesillo', 'chismol', 'salsa_picante', 'pot', 'curtido', 'oil', 'water', 'bowl', 'elote', 'sopa_tortilla_mix', 'maruchan_shrimp', 'shrimp'];
              } else {
                ingredients = ['cup', 'coffee', 'soda', 'water', 'fresco_tamarindo', 'fresco_mango', 'fresco_jamaica', 'fresco_horchata'];
              }
              
              return ingredients.map((id) => (
                <button
                  key={id}
                  onClick={() => handleCookIngredient(id)}
                  disabled={ingredientStock[id] <= 0}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 p-2 md:p-4 border border-stone-700 rounded-2xl transition-all active:scale-90 group shadow-md backdrop-blur-sm relative overflow-hidden",
                    id === 'plate' || id === 'cup' || id === 'bowl' || id === 'pot' ? "bg-stone-700/50 border-stone-600" : "bg-stone-800/80",
                    ingredientStock[id] <= 0 && "opacity-30 grayscale cursor-not-allowed"
                  )}
                >
                  <div className="absolute top-1 right-2 text-[9px] font-mono text-stone-500 flex items-center gap-0.5">
                    <Store size={8} /> {ingredientStock[id]}
                  </div>
                  <span className="text-2xl md:text-3xl">{INGREDIENTS[id].icon}</span>
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-stone-500 text-center leading-tight">{INGREDIENTS[id].name}</span>
                  {ingredientStock[id] <= 0 && (
                    <div className="absolute inset-0 bg-red-900/10 flex items-center justify-center">
                      <span className="text-[8px] bg-red-600 text-white px-1 font-black rounded-sm uppercase -rotate-12">{t.outOfStock}</span>
                    </div>
                  )}
                </button>
              ));
            })()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StationStove({ t, cookingItems, collectIngredient, stoveSlots }: any) {
  return (
    <div className="bg-stone-800/60 rounded-3xl p-4 md:p-6 border border-stone-700 flex flex-col gap-4 h-full">
      <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tighter text-stone-400">
        <Flame className="text-red-500" /> {t.stove}
      </h3>
      <div className="grid grid-cols-1 gap-3 flex-1 overflow-y-auto scrollbar-hide content-start">
        {[...Array(stoveSlots)].map((_, idx) => {
          const item = cookingItems[idx];
          const isReady = item && item.progress >= 100;
          
          return (
            <div 
              key={idx} 
              className={cn(
                "bg-stone-900 rounded-2xl p-4 flex items-center gap-4 relative border transition-all duration-500 overflow-hidden",
                !item ? "border-stone-800/50 opacity-60" : 
                isReady ? "border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.2)]" : "border-stone-700 shadow-inner"
              )}
            >
              {item ? (
                <>
                  {/* Steam effect when cooking */}
                  {!isReady && (
                    <motion.div 
                      animate={{ y: [-5, -20], opacity: [0, 0.5, 0], scale: [1, 1.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute left-8 top-2 text-stone-500 pointer-events-none"
                    >
                      ♨️
                    </motion.div>
                  )}

                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={isReady ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                    transition={isReady ? { repeat: Infinity, duration: 2 } : {}}
                    className={cn("text-4xl shrink-0 z-10", isReady && "drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]")}
                  >
                    {INGREDIENTS[item.ingredient].icon}
                  </motion.div>

                  <div className="flex-1 z-10">
                    <div className="flex justify-between items-end mb-1">
                      <span className="text-[10px] font-bold uppercase text-stone-500">
                        {isReady ? '¡LISTO!' : 'COCINANDO'}
                      </span>
                      <span className="text-[10px] font-mono text-orange-500">{Math.floor(item.progress)}%</span>
                    </div>
                    <div className="h-2 bg-stone-800 rounded-full overflow-hidden">
                      <motion.div 
                        className={cn(
                          "h-full transition-colors",
                          isReady ? "bg-orange-500" : "bg-gradient-to-r from-orange-600 to-yellow-500"
                        )}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>

                  {item.progress >= 100 && (
                    <button 
                      onClick={() => collectIngredient(item.id, item.ingredient)}
                      className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-[10px] uppercase transition-all shadow-lg active:scale-95 z-20 animate-pulse"
                    >
                      {t.collect}
                    </button>
                  )}
                  
                  {/* Animated background glow for ready items */}
                  {isReady && (
                    <motion.div 
                      animate={{ opacity: [0.05, 0.15, 0.05] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-orange-500" 
                    />
                  )}
                </>
              ) : (
                <div className="w-full text-center text-stone-700 font-black italic tracking-widest opacity-30 text-[10px] py-4">
                  {t.empty}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StationInventory({ t, inventory, setInventory, addToPrepTable }: any) {
  return (
    <div className="bg-stone-800/60 rounded-3xl p-4 md:p-6 border border-stone-700 flex flex-col gap-4 overflow-hidden h-full">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tighter text-stone-400">
          <ShoppingBag className="text-blue-500" /> {t.inventory}
        </h3>
        <button onClick={() => setInventory([])} className="p-2 hover:text-red-400 transition-colors"><Trash2 size={18} /></button>
      </div>
      <div className="flex-1 flex flex-wrap content-start gap-3 overflow-y-auto scrollbar-hide">
        {inventory.map((ing: any, idx: number) => (
          <motion.button
            key={`${ing}-${idx}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addToPrepTable(ing, idx)}
            className="w-14 h-14 bg-stone-800 border-2 border-stone-700 rounded-2xl flex items-center justify-center text-3xl shadow-md hover:border-orange-500 transition-colors"
          >
            {INGREDIENTS[ing as IngredientId].icon}
          </motion.button>
        ))}
        {inventory.length === 0 && (
          <div className="w-full flex-1 flex flex-col items-center justify-center opacity-20 relative pt-10">
            <ShoppingBag size={48} />
          </div>
        )}
      </div>
    </div>
  );
}

function StationPrepTable({ t, prepTable, clearPrepTable, customers, removeFromPrepTable }: any) {
  const currentOrder = customers.length > 0 ? RECIPES[customers[0].order] : null;

  return (
    <div className="bg-stone-800/60 rounded-3xl p-4 md:p-6 border-b-4 border-orange-500 border border-stone-700 flex flex-col gap-4 overflow-hidden h-full relative">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tighter text-orange-500">
          <ChefHat /> {t.prepTable}
        </h3>
        <button onClick={clearPrepTable} className="p-2 hover:text-red-400 transition-colors"><Trash2 size={18} /></button>
      </div>
      <div className="flex-1 flex flex-col-reverse items-center relative bg-stone-900/40 rounded-3xl border border-stone-700/50 p-6 shadow-inner min-h-[220px]">
        <AnimatePresence>
          {prepTable.map((ing: any, idx: number) => (
            <motion.button
              key={`${ing}-${idx}`}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => removeFromPrepTable(idx)}
              className="text-7xl filter drop-shadow-2xl -mt-10 first:mt-0 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
              style={{ zIndex: idx }}
            >
              {INGREDIENTS[ing as IngredientId].icon}
            </motion.button>
          ))}
        </AnimatePresence>
        {prepTable.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-600 gap-2 opacity-30">
            <ChefHat size={48} />
            <span className="font-bold uppercase tracking-widest text-xs">{t.build}...</span>
          </div>
        )}
      </div>

      {/* Checklist Bar */}
      {currentOrder && (
        <div className="absolute bottom-6 right-6 flex flex-col gap-1 bg-stone-900/90 p-2 rounded-xl border border-stone-700 backdrop-blur-sm shadow-2xl z-20 max-w-[120px]">
          <div className="text-[8px] font-black uppercase text-stone-500 tracking-widest mb-1 text-center">Secuencia</div>
          <div className="flex flex-col gap-1">
            {currentOrder.ingredients.map((ing, idx) => {
              const prepIng = prepTable[idx];
              const isFilled = idx < prepTable.length;
              const isCorrect = isFilled && prepIng === ing;
              
              return (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <div className="w-5 h-5 bg-stone-800 rounded-md flex items-center justify-center text-[10px]">
                    {INGREDIENTS[ing].icon}
                  </div>
                  {isFilled && (
                    isCorrect ? (
                      <span className="text-green-500 font-bold text-[10px]">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-[10px]">x</span>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNavBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-all rounded-2xl mx-1 relative overflow-hidden",
        active ? "bg-orange-500/10 text-orange-500" : "text-stone-500"
      )}
    >
      {active && (
        <motion.div 
          layoutId="mobile-nav-indicator"
          className="absolute inset-0 bg-orange-500/10 rounded-2xl"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <div className={cn("transition-transform duration-350 z-10", active && "scale-125 -translate-y-1")}>
        {React.cloneElement(icon as React.ReactElement, { size: 26, strokeWidth: active ? 3 : 2 })}
      </div>
      <span className={cn("text-[8px] font-black uppercase tracking-widest z-10 transition-all", active ? "opacity-100 scale-110" : "opacity-60")}>
        {label}
      </span>
    </button>
  );
}
