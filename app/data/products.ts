export interface Product {
    id: string;
    name: string;
    subtitle: string;
    price: number;
    category: string;
    description: string;
    notes: {
        top: string[];
        heart: string[];
        base: string[];
    };
    volume: string[];
    featured: boolean;
    mood: string;
    gradient: string;
}

export const products: Product[] = [
    {
        id: "noir-oud",
        name: "Noir Oud",
        subtitle: "The Darkness of Arabia",
        price: 189,
        category: "Oriental",
        description:
            "A journey into the ancient spice routes. Rich, smoky oud intertwines with precious saffron and dark resins, leaving a trail of timeless elegance.",
        notes: {
            top: ["Saffron", "Bergamot", "Black Pepper"],
            heart: ["Oud", "Rose Damascus", "Patchouli"],
            base: ["Amber", "Musk", "Sandalwood"],
        },
        volume: ["30ml", "50ml", "100ml"],
        featured: true,
        mood: "Mysterious & Sensual",
        gradient: "linear-gradient(135deg, #1a0a00, #3d1f08)",
    },
    {
        id: "velvet-rose",
        name: "Velvet Rose",
        subtitle: "A Garden at Dusk",
        price: 165,
        category: "Floral",
        description:
            "Lush Bulgarian roses kissed by warm sunset. An intimate and romantic fragrance that evokes memories of secret gardens and whispered promises.",
        notes: {
            top: ["Bulgarian Rose", "Lychee", "Peach"],
            heart: ["Rose Absolute", "Jasmine", "Ylang Ylang"],
            base: ["White Musk", "Vanilla", "Cedar"],
        },
        volume: ["30ml", "50ml", "100ml"],
        featured: true,
        mood: "Romantic & Feminine",
        gradient: "linear-gradient(135deg, #1a0010, #3d1025)",
    },
    {
        id: "amber-dynasty",
        name: "Amber Dynasty",
        subtitle: "Empire of Warmth",
        price: 210,
        category: "Amber",
        description:
            "Golden amber reigns supreme in this opulent composition. A warm, enveloping fragrance that exudes confidence, power, and timeless sophistication.",
        notes: {
            top: ["Cardamom", "Pink Pepper", "Neroli"],
            heart: ["Labdanum", "Benzoin", "Myrrh"],
            base: ["Golden Amber", "Oud", "Tonka Bean"],
        },
        volume: ["50ml", "100ml"],
        featured: true,
        mood: "Bold & Opulent",
        gradient: "linear-gradient(135deg, #1a1000, #3d2800)",
    },
    {
        id: "silver-mist",
        name: "Silver Mist",
        subtitle: "Morning on the Mountains",
        price: 145,
        category: "Fresh",
        description:
            "Crisp mountain air meets delicate aquatic notes. A refreshing and serene fragrance that captures the purity of nature at dawn.",
        notes: {
            top: ["Sea Salt", "Eucalyptus", "Lemon"],
            heart: ["Violet", "White Tea", "Iris"],
            base: ["Driftwood", "Musks", "Ambergris"],
        },
        volume: ["30ml", "50ml", "100ml"],
        featured: false,
        mood: "Fresh & Serene",
        gradient: "linear-gradient(135deg, #0a0f1a, #1525385)",
    },
    {
        id: "santal-ritual",
        name: "Santal Ritual",
        subtitle: "Sacred Wood",
        price: 178,
        category: "Woody",
        description:
            "Pure Mysore sandalwood at its finest. A meditation in wood — creamy, warm, and profoundly calming, like incense rising in a temple at dawn.",
        notes: {
            top: ["Incense", "Cardamom", "Pink Pepper"],
            heart: ["Sandalwood", "Vetiver", "Guaiac Wood"],
            base: ["White Musk", "Amber", "Benzoin"],
        },
        volume: ["30ml", "50ml", "100ml"],
        featured: false,
        mood: "Calm & Meditative",
        gradient: "linear-gradient(135deg, #0f0a05, #2a1a08)",
    },
    {
        id: "nuit-etoile",
        name: "Nuit Étoilée",
        subtitle: "The Starred Night",
        price: 225,
        category: "Oriental",
        description:
            "Under a velvet sky scattered with stars, this nocturnal masterpiece blends rare iris with smoky leather and precious woods, creating an unforgettable signature.",
        notes: {
            top: ["Iris", "Aldehydes", "Bergamot"],
            heart: ["Leather", "Jasmine Sambac", "Violet"],
            base: ["Dark Oud", "Vetiver", "Ambergris"],
        },
        volume: ["50ml", "100ml"],
        featured: true,
        mood: "Nocturnal & Elegant",
        gradient: "linear-gradient(135deg, #05000f, #150030)",
    },
];
