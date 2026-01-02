const { getDb } = require("../db/db");
const fs = require("fs");
const path = require("path");



async function main() {
  const db = await getDb();

  // Kategorie
  const cats = [
    { slug: "candle-flower-boxy", name: "Candle Flower Boxy" },
    { slug: "bestsellery", name: "Bestsellery" },
    { slug: "bozenarodzenie", name: "Bożenarodzenie" },
  ];
  for (const c of cats) {
    await db.run("INSERT OR IGNORE INTO categories (slug, name) VALUES (?, ?)", c.slug, c.name);
  }

  const catMap = new Map((await db.all("SELECT id, slug FROM categories")).map(c => [c.slug, c.id]));

  // Produkty (placeholdery — podmienisz na swoje grafiki)
  function readDesc(file) {
  const p = path.join(__dirname, "descriptions", file);
  return fs.readFileSync(p, "utf8").trim();
}


  const products = [
    {
      slug: "candle-flower-box-swiece-sojowe-zapachowe-roze-ombre",
      name: "Mini Candle Flower Box – Świece Sojowe Zapachowe – Róże Ombre",
      description: readDesc("flower-box-roze-ombre.txt"),
      price_cents: 6000,
      image_url: "/assets/candle-flower-box-swiece-sojowe-bukiet-roz-handmade-atmoshome.jpg",
      category_slug: "candle-flower-boxy",
    },
    {
      slug: "piernikowy-ludzik",
      name: "Świąteczna Świeczka Sojowa Zapachowa – Piernikowy Ludzik – handmade",
      description: readDesc("piernikowy-ludzik.txt"),
      price_cents: 8999,
      image_url: "/assets/Swieca-Sojowa-Swiateczna-Piernikowy-Ludzik-AtmosHome.pl_.jpg",
      category_slug: "bozenarodzenie",
    },
    {
      slug: "gwiazdor",
      name: "Świąteczna Świeca Sojowa Święty Mikołaj – Gwiazdor – handmade",
      description: readDesc("gwiazdor.txt"),
      price_cents: 6999,
      image_url: "/assets/Swieca-Sojowa-Swiateczna-Mikolaj-Gwiazdor-Ozdoba-Atmos-Home.jpg",
      category_slug: "bozenarodzenie",
    },
    {
      slug: "choinka",
      name: "Świąteczna Świeca Sojowa Zapachowa Duża Zielona Choinka – handmade",
      description: readDesc("choinka.txt"),
      price_cents: 10000,
      image_url: "/assets/Swiateczna-Swieca-Sojowa-Zapachowa-Duza-Choinka-Zielona-Ozdoba-Atmos-Home.jpg",
      category_slug: "bozenarodzenie",
    },
    {
      slug: "balwanek",
      name: "Świąteczna Świeca Sojowa Bałwanek – ręcznie robione",
      description: readDesc("balwanek.txt"),
      price_cents: 15000,
      image_url: "/assets/Swieca-Sojowa-Swiateczna-Balwanek-Wigilijne-Ozdoby-Atmos-Home.jpg",
      category_slug: "bozenarodzenie",
    },
    {
      slug: "roza-zapachowa",
      name: "Świeca Sojowa na Podziękowania dla Gości – Róża Zapachowa z różowym",
      description: readDesc("roza-zapachowa.txt"),
      price_cents: 1400,
      image_url: "/assets/Swieca-Sojowa-Zapachowa-Roza-Podziekowania-Na-Patyku-AtmosHome.jpg",
      category_slug: "bestsellery",
    },
    {
      slug: "box-stokrotki",
      name: "Box Prezentowy – Zestaw 4 świece sojowe Zapachowe Stokrotki z różowym",
      description: readDesc("box-stokrotki.txt"),
      price_cents: 3600,
      image_url: "/assets/Swiece-Sojowe-Zapachowe-Zestaw-Na-Prezent-AtmosHome.jpg",
      category_slug: "bestsellery",
    },
     {
      slug: "maly-mis",
      name: "Świeczka Sojowa mały Miś – Podziękowanie dla Gości",
      description: readDesc("maly-mis.txt"),
      price_cents: 850,
      image_url: "/assets/Swieczka-sojowa-podziekowanie-goscie-Misiu-handmade-AtmosHome.jpg",
      category_slug: "bestsellery",
    },
    {
      slug: "candle-flower-box-swiece-sojowe-zapachowe-kremowa-zielen",
      name: "Candle Flower Box – Świeca Sojowa Zapachowa Piwonia – Kremowa Zieleń",
      description: readDesc("flower-box-kremowa-zielen.txt"),
      price_cents: 7500,
      image_url: "/assets/candle-flower-box-wieczny-bukiet-swiece-handmade-piwonia-kremowa-gold-atmoshome.jpg",
      category_slug: "candle-flower-boxy",
    },
    {
      slug: "piwonia",
      name: "Świece sojowe Zapachowe Piwonie Różowe Ombre – ręcznie robione",
      description: readDesc("piwonia.txt"),
      price_cents: 2400,
      image_url: "/assets/PIWONIA.jpg",
      category_slug: "bestsellery",
    },
  ];

  for (const p of products) {
    const category_id = catMap.get(p.category_slug) || null;
    await db.run(
      `
      INSERT OR IGNORE INTO products (slug, name, description, price_cents, image_url, category_id)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      p.slug, p.name, p.description, p.price_cents, p.image_url, category_id
    );
  }

  console.log("✅ Seed done. Categories/products inserted.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
