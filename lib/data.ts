export const CONFIG = {
  instagram: "nailtastic.pk",
  // Country code + number, no "+" or spaces, e.g. "923001234567". Empty = orders go to Instagram DM.
  whatsapp: "",
  currency: "Rs",
};

export type CategoryId =
  | "earrings"
  | "bangles"
  | "rings"
  | "necklaces"
  | "anklets"
  | "bridal"
  | "boxes"
  | "nails";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  ur: string;
  cover: string;
  range: string[];
};

export type Product = {
  id: string;
  cat: CategoryId;
  name: string;
  quote: string;
  reel: string;
  tags: string[];
  /** null shows "Price on DM" */
  price: number | null;
};

export const CATS: Category[] = [
  { id: "earrings", name: "Earrings & Jhumkas", short: "Jhumkas", ur: "جھمکے", cover: "e01",
    range: ["Silver Sahara jhumkas", "Ear chains", "Bali jhumkas", "Kashmiri jhumkas"] },
  { id: "bangles", name: "Bangles & Churiyan", short: "Bangles", ur: "چوڑیاں", cover: "b07",
    range: ["Raindrop bangles", "Kashmiri churiyan", "Ghungroo bangles", "Kangan", "Karay", "Chunky gold-tone bangles"] },
  { id: "rings", name: "Rings & Bracelets", short: "Rings", ur: "انگوٹھیاں", cover: "r10",
    range: ["Rings", "Ring stacks", "Stainless-steel bracelets"] },
  { id: "necklaces", name: "Necklaces", short: "Necklaces", ur: "ہار", cover: "n06",
    range: ["Swan necklace", "Pendants", "Necklace sets"] },
  { id: "anklets", name: "Anklets, Chains & Cuffs", short: "Chains", ur: "پائل", cover: "r08",
    range: ["Payal", "Waist chains", "Arm cuffs", "Hand chains"] },
  { id: "bridal", name: "Bridal & Traditional", short: "Bridal", ur: "دلہن", cover: "n05",
    range: ["Bridal kalere", "Head chains", "Gajray", "Hair accessories", "Stainless-steel nose pins", "Afghan-style jewellery"] },
  { id: "boxes", name: "Jewellery Boxes", short: "Boxes", ur: "ڈبیاں", cover: "r03",
    range: ["Jhumka boxes", "Bangle boxes", "Ring boxes"] },
  { id: "nails", name: "Nails", short: "Nails", ur: "ناخن", cover: "r09",
    range: ["French nails", "Golden nails", "Sheer pink & cherry red with bows"] },
];

const P = (
  id: string, cat: CategoryId, name: string, quote: string, reel: string,
  tags: string[] = [], price: number | null = null,
): Product => ({ id, cat, name, quote, reel: `https://www.instagram.com/${reel}/`, tags, price });

export const PRODUCTS: Product[] = [
  P("e01", "earrings", "Pearl Sahara Jhumkas with Ear Chains", "Sir jee, kuch acha karne ka dil kare to ye wala jhumka dila dena 🥺", "nailtastic.pk/reel/DgJuz-eIF9s", ["Sahara", "Ear chain", "Pearl"]),
  P("e02", "earrings", "Kundan Pearl Sahara Jhumkas", "Kuch acha karny ka dil karay to ye wala jhumka dila dyna", "nailtastic.pk/reel/DgCiLyyIqmB", ["Sahara", "Pearl"]),
  P("e04", "earrings", "Crystal Chandbali Tassel Earrings", "Kuch acha karne ka dil kare to ye wale jhumke dila dena 🥺❤️", "nailtastic.pk/reel/DfzUN-_IIFH", ["Chandbali", "Gold-tone"]),
  P("e05", "earrings", "Kashmiri Crystal Jhumkas", "Aap kab mujhe ye pyara sa Kashmiri jhumka dilayenge? 🥺❤️", "nailtastic.pk/reel/DfxRObTIwy3", ["Kashmiri"]),
  P("e06", "earrings", "Golden Bali Jhumkas, Long Drop", "Sir jee, apni pasandida aurat ko ye pyara sa jhumka to dila hi sakte ho ❤️", "nailtastic.pk/reel/DfrSCsEI_ep", ["Bali", "Gold-tone"]),
  P("e07", "earrings", "Mini Jhumka with Ear Chain", "Aik pyara sa jhumka to me bhi deserve karti hu 😔❤️", "nailtastic.pk/reel/Dfjnigdz-b7", ["Ear chain", "Everyday"]),
  P("e08", "earrings", "Kashmiri Jhumkas: Gold & Silver", "Kashmiri bangles to dilai nahi, Kashmiri jhumky hi dila do 🥺❤️", "nailtastic.pk/reel/DezcxI3I0to", ["Kashmiri", "Two tones"]),
  P("e09", "earrings", "Oxidised Silver Chandbali Jhumkas", "Kuch acha karny ka man kry to ye wala jhumka dila dyna 🥺❤️", "nailtastic.pk/reel/DfBq0BpI_xw", ["Oxidised", "Chandbali"]),

  P("b01", "bangles", "Golden Churiyan with Jhumki Latkan", "Ap ka dil nahi krta mujhy ye churiyan dilany ka? ❣️", "nailtastic.pk/reel/DgF8cW4z-oI", ["Churiyan", "Latkan"]),
  P("b02", "bangles", "Silver Ghungroo Crystal Bangles", "Princess day bhi guzar gaya, nahi dilaya naa apny mujhy tohfa 😔💔", "nailtastic.pk/reel/Df5KbIdoV-r", ["Ghungroo", "Silver-tone"]),
  P("b03", "bangles", "Flower Charm Churiyan (Princess Edit)", "19 November ko princess day hai, mein bhi to Ap ki princess hu 🎀", "nailtastic.pk/reel/DfuqI2_ID3E", ["Churiyan", "Florals"]),
  P("e03", "bangles", "Princess Day Glass Churiyan Set", "Socha yaad dila doon 😜", "nailtastic.pk/reel/Df0aMJlIqk8", ["Churiyan", "Gift"]),
  P("b04", "bangles", "Oxidised Kangan with Ghungroo", "Ap nahi dilaogy to kon dilayega? 🥺❤️", "nailtastic.pk/reel/DfehZRUIGeM", ["Kangan", "Oxidised"]),
  P("b05", "bangles", "Chunky Gold-tone Bangles (Zaryab-inspired)", "The Reality 🥺💗✨", "nailtastic.pk/reel/DfH5-5WovPJ", ["Chunky", "Gold-tone"]),
  P("b06", "bangles", "Antique Gold Bangles with Jhumki", "Ap kab dilwaye gy mujhy ye bangles? 🥺❤️", "nailtastic.pk/reel/DfFM11OoqIS", ["Festive", "Antique"]),
  P("b07", "bangles", "Mirror-work Karay", "Pasandida aurat ko ye walay karay dila dein naa 🥺❤️", "nailtastic.pk/reel/De6q5wdIrTw", ["Karay", "Multicolour"]),
  P("b08", "bangles", "Raindrop Bangles", "Sunlight, silver and a little bit of rain 🌧️", "nailtastic.pk/reel/Dezg6zPI2TB", ["Raindrop", "Silver-tone"]),
  P("b09", "bangles", "Gold Kangan with Hath Phool", "❤️", "nailtastic.pk/reel/DewcHSvI8Uk", ["Kangan", "Hand chain"]),
  P("b10", "bangles", "Silver Kashmiri Churiyan with Jhumki", "Ap kab dilwaogy mujhy ye churiyan? 🥹", "nailtastic.pk/reel/DemMdQqIPhl", ["Kashmiri", "Silver-tone"]),
  P("e10", "bangles", "Black Kangan with Silver Jhumki", "Dila dein na apni pasandida aurat ko ye bangles 🥺", "nailtastic.pk/reel/DfP1CBKIoVJ", ["Kangan", "Black"]),

  P("r01", "rings", "Bow Stainless-Steel Bracelet", "Stainless steel bracelet, won't fade, won't tarnish ✨", "nailtastic.pk/reel/DduJiqRzfx0", ["Bracelet", "Stainless steel"]),
  P("r05", "rings", "Gemstone Cocktail Rings", "A ring you never knew you needed in your collection 💍", "nailtastic.pk/reel/DRrsSddCDl8", ["Statement"]),
  P("r06", "rings", "Rings: Restocked", "Rings restockeddd ✨", "nailtastic.pk/reel/DRpSv5niHZ3", ["Restock"]),
  P("r07", "rings", "Silver Rings: New Collection", "Rings new collection 🤍", "nailtastic.pk/reel/DRZqjJpCNkG", ["New in", "Silver-tone"]),
  P("r10", "rings", "Everyday Ring Stack", "Ring stack 💍 + French nails", "nailtastic.pk/reel/DNOUzoqTvwr", ["Ring stack"]),

  P("n01", "necklaces", "Delicate Charm Chain", "Do you think we'll be in love?", "nailtastic.pk/reel/DejtD3SoCAe", ["Dainty"]),
  P("n02", "necklaces", "Zircon Necklace Set with Earrings", "Your sign to buy her the necklace", "nailtastic.pk/reel/Deg7hYzogOm", ["Set", "Zircon"]),
  P("n03", "necklaces", "Afghan Coin Pendant Set", "Pasandida mard ko bhi deti hu, wohi dilaye ga ye sab ✨😋❤️", "nailtastic.pk/reel/DS3mFLfiBVo", ["Afghan-style", "Set"]),
  P("n04", "necklaces", "Stainless-Steel Pendant Chains", "I found the perfect voice for my necklaces 😝", "nailtastic.pk/reel/DSJ-L2uiDH1", ["Stainless steel"]),
  P("n06", "necklaces", "Black Heart & Locket Pendants", "Stainless steel jewellery ✨❤️", "nailtastic.pk/reel/DPwHVbACB6g", ["Stainless steel", "Pendant"]),
  P("n07", "necklaces", "Moon, Butterfly & Fairy Charms", "Find a guy who gives you necklace, not trauma", "nailtastic.pk/reel/DNJL6KNI2y0", ["Charms", "Silver-tone"]),
  P("n08", "necklaces", "Hello Kitty Pressed-Flower Pendant", "Pressed pink blossoms in glass 🌸", "jeweltastic.pk/reel/DJ_O3fSo_Lv", ["Cute", "Gift"]),
  P("n09", "necklaces", "Snow White Wish-Bottle Necklace", "Pinteresty necklace ✨", "jeweltastic.pk/reel/DJboTfTIh6k", ["Cute", "Gift"]),
  P("n10", "necklaces", "Black Heart Necklace & Earring Set", "POV: You wear this heart set every day as a reminder to love yourself", "jeweltastic.pk/reel/DI_ktZBIrGy", ["Set", "Everyday"]),

  P("r08", "anklets", "Daisy Hand Chain", "Imagine hating on me while I'm just here obsessing over my new handchains ✨🌸", "nailtastic.pk/reel/DPBl8RdCKDh", ["Hand chain", "Florals"]),

  P("n05", "bridal", "Afghan-style Silver Set", "Desi girl aesthetics ✨🕊️", "nailtastic.pk/reel/DRzp1XjCGKf", ["Afghan-style", "Traditional"]),

  P("r02", "boxes", "Velvet Ring Box with Four Rings", "I lied, I want this ✨💐", "nailtastic.pk/reel/Db1PRLnoZpe", ["Ring box", "Gift"]),
  P("r03", "boxes", "Ring Box Gift Set", "Sir jee, kuch acha karny ka man kare to ye ring box dila dyna 💍🤍", "nailtastic.pk/reel/Dbq_A-8oFtD", ["Ring box", "Gift"]),

  P("r04", "nails", "Golden Nails", "Golden nails ✨", "nailtastic.pk/reel/DMp9E5wIEjH", ["Press-on", "Gold accents"]),
  P("r09", "nails", "Realistic French Nails", "Realistic French nails ✨🌸", "nailtastic.pk/reel/DOdmmXgCPKJ", ["Press-on", "French"]),
];

export const byId: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
export const catOf = (id: CategoryId) => CATS.find((c) => c.id === id)!;
export const countIn = (id: CategoryId) => PRODUCTS.filter((p) => p.cat === id).length;
export const priceText = (p: Product) =>
  p.price == null ? "Price on DM" : `${CONFIG.currency} ${p.price.toLocaleString()}`;

export const hintText = (ids: string[]) =>
  `Sir jee 🥺 kuch acha karne ka dil kare to ye dila dena ❤️\n\n${ids
    .map((id) => "• " + byId[id].name)
    .join("\n")}\n\nSab Nailtastic pe hai: instagram.com/${CONFIG.instagram}`;

export const orderText = (ids: string[]) =>
  ids.length
    ? `Assalam o Alaikum! I'd like to order:\n\n${ids
        .map((id) => `• ${byId[id].name} (${priceText(byId[id])})`)
        .join("\n")}\n\nPlease share price & delivery details. Thank you!`
    : "Assalam o Alaikum! I'd like to place an order.";
