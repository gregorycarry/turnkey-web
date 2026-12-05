import type { Lang } from "../i18n/ui";

export interface ListingImage {
  src: string;
  alt: string;
}

export interface ListingMetric {
  label: string;
  value: string;
}

export interface Listing {
  code: string;
  type: string;
  zone: string;
  kind: "trespasse" | "walls";
  category: "fb" | "commerce" | "atypical";
  price?: string;
  /** Mandate concluded: card/page show a "sold" state and the request form is hidden. */
  sold?: boolean;
  description?: string;
  images?: ListingImage[];
  /** Absolute URL to a 1200x630 image used for social-share previews (WhatsApp, etc). */
  ogImage?: string;
  metrics: ListingMetric[];
  financials?: ListingMetric[];
  mapQuery?: string;
  /** Explicit center coordinates so the embed reliably zooms to the neighbourhood instead of defaulting to a world view. */
  mapLat?: number;
  mapLng?: number;
  metro?: string;
  nearbyShops?: string;
  environment?: string[];
  strengths: string[];
  reason: string;
}

// Site-relative detail page URL for a given listing code, per language
// (slugs differ across languages, consistent with the rest of the site's routing).
export function listingDetailUrl(lang: Lang, code: string): string {
  const slug = lang === "pt" ? "mandato" : lang === "fr" ? "mandat" : "listing";
  const prefix = lang === "pt" ? "" : `/${lang}`;
  return `${prefix}/${slug}/${code}`;
}

export function listingDetailUrls(code: string): Record<Lang, string> {
  return {
    pt: listingDetailUrl("pt", code),
    fr: listingDetailUrl("fr", code),
    en: listingDetailUrl("en", code),
  };
}

// Active mandates (featured listings) — translations inline so we don't bloat ui.ts
export function getListings(lang: Lang): Listing[] {
  const tr = (pt: string, fr: string, en: string) => (lang === "pt" ? pt : lang === "fr" ? fr : en);

  return [
    {
      code: "TK-2026-008",
      type: tr("Wellness, coliving e coworking com sauna e ice bath", "Wellness, coliving et coworking avec sauna et ice bath", "Wellness, coliving and coworking with sauna and ice bath"),
      zone: tr("Rua Mayer Garção 110 · Estoril, Cascais", "Rua Mayer Garção 110 · Estoril, Cascais", "Rua Mayer Garção 110 · Estoril, Cascais"),
      kind: "trespasse" as const,
      category: "commerce" as const,
      price: "70 000 €",
      ogImage: "https://turnkey.pt/listings/tk-2026-008/og.jpg",
      images: [
        { src: "/listings/tk-2026-008/wellness.jpg", alt: tr("Duas saunas barril e dois banhos de gelo sob a pérgola", "Deux saunas tonneaux et deux bains froids sous la pergola", "Two barrel saunas and two ice baths under the pergola") },
        { src: "/listings/tk-2026-008/garden.jpg", alt: tr("O jardim: caminho, relvado, zona de estar exterior e saunas", "Le jardin : allée, gazon, salon extérieur et saunas", "The garden: path, lawn, outdoor lounge and saunas") },
        { src: "/listings/tk-2026-008/wellness-area.jpg", alt: tr("Espaço wellness: saunas, banhos de gelo e zona de descanso", "Espace wellness : saunas, bains froids et coin détente", "Wellness area: saunas, ice baths and lounge corner") },
        { src: "/listings/tk-2026-008/lodgy.jpg", alt: tr("O Lodgy: cabine envidraçada aberta para o jardim", "Le Lodgy : cabane vitrée ouvrant sur le jardin", "The Lodgy: glass cabin opening onto the garden") },
        { src: "/listings/tk-2026-008/path.jpg", alt: tr("Caminho de acesso ao jardim ao longo da sebe", "Allée d'accès au jardin le long de la haie", "Garden access path along the hedge") },
        { src: "/listings/tk-2026-008/facade.jpg", alt: tr("Fachada e portão, Rua Mayer Garção 110", "Façade et portail, Rua Mayer Garção 110", "Façade and gate, Rua Mayer Garção 110") },
        { src: "/listings/tk-2026-008/terrace.jpg", alt: tr("Terraço traseiro e acesso aos quartos do rés-do-chão", "Terrasse arrière et accès aux chambres du rez-de-chaussée", "Rear terrace and access to the ground-floor rooms") },
        { src: "/listings/tk-2026-008/coliving.jpg", alt: tr("Espaço coliving: cozinha aberta e sala luminosa", "Espace coliving : cuisine ouverte et salon lumineux", "Coliving space: open kitchen and bright living area") },
        { src: "/listings/tk-2026-008/lounge.jpg", alt: tr("Sala de coliving com pufes e cozinha aberta", "Salon coliving avec poufs et cuisine ouverte", "Coliving lounge with bean bags and open kitchen") },
        { src: "/listings/tk-2026-008/outdoor-shower.jpg", alt: tr("Duche exterior em madeira", "Douche extérieure en bois", "Wooden outdoor shower") },
        { src: "/listings/tk-2026-008/room-ground.jpg", alt: tr("Quarto no rés-do-chão com roupeiro e acesso ao terraço", "Chambre du rez-de-chaussée avec penderie et accès terrasse", "Ground-floor bedroom with wardrobe and terrace access") },
        { src: "/listings/tk-2026-008/room-2.jpg", alt: tr("Quarto duplo com porta de vidro para o pátio", "Chambre double avec porte-fenêtre sur le patio", "Double bedroom with glass door to the patio") },
        { src: "/listings/tk-2026-008/room-3.jpg", alt: tr("Quarto duplo luminoso com arrumação", "Chambre double lumineuse avec rangements", "Bright double bedroom with storage") },
        { src: "/listings/tk-2026-008/loft-bedroom.jpg", alt: tr("Mezanino: quarto em estrado e zona de roupeiro", "Mezzanine : chambre sur estrade et dressing", "Loft: bedroom on a platform and dressing area") },
        { src: "/listings/tk-2026-008/attic.jpg", alt: tr("Sala sob o telhado com clarabóia", "Pièce sous combles avec velux", "Attic room with skylight") },
        { src: "/listings/tk-2026-008/desk.jpg", alt: tr("Zona de escritório com vista para os telhados", "Coin bureau avec vue sur les toits", "Desk corner with rooftop view") },
        { src: "/listings/tk-2026-008/hallway.jpg", alt: tr("Corredor do mezanino", "Couloir de la mezzanine", "Loft hallway") },
        { src: "/listings/tk-2026-008/laundry.jpg", alt: tr("Lavandaria com máquina de lavar roupa e lava-loiça duplo", "Buanderie avec lave-linge et double évier", "Laundry room with washing machine and double sink") },
        { src: "/listings/tk-2026-008/bath-1.jpg", alt: tr("Casa de banho com duche", "Salle de bains avec douche", "Bathroom with shower") },
        { src: "/listings/tk-2026-008/bath-2.jpg", alt: tr("Casa de banho com banheira e bidé", "Salle de bains avec baignoire et bidet", "Bathroom with bathtub and bidet") },
        { src: "/listings/tk-2026-008/studio-bath.jpg", alt: tr("Casa de banho do estúdio: marcas de humidade visíveis no teto", "Salle de bains du studio : traces d'humidité visibles au plafond", "Studio bathroom: visible damp marks on the ceiling") },
        { src: "/listings/tk-2026-008/studio-bath-2.jpg", alt: tr("Casa de banho do estúdio, outro ângulo", "Salle de bains du studio, autre angle", "Studio bathroom, other angle") },
      ],
      description: tr(
        "Um refúgio de calma a poucos minutos das praias, em Estoril (Cascais), com amplos espaços exteriores e uma clientela muito internacional. Uma operação já instalada: duas saunas e dois banhos de gelo, três quartos arrendados em coliving, lounge interior, jardim com cobertura retrátil e um espaço de coworking em conclusão. Negócio chave na mão, com todos os equipamentos incluídos no preço, mais a marca, o site, as redes sociais e a base de clientes. Serve quem quer operar um negócio de wellness, viver e trabalhar em Estoril, ou desenvolver uma operação com várias alavancas de crescimento. Exige um operador presente: não é um rendimento passivo. Os valores abaixo são declarados pelo cedente e serão verificados em diligência. Os projetos de crescimento (alojamento local, segunda sauna em simultâneo) dependem de licenças e de obras, e não estão garantidos. Imagens parcialmente retocadas digitalmente.",
        "Un havre de paix à quelques minutes des plages, à Estoril (Cascais), avec de grands espaces extérieurs et une clientèle très internationale. Une exploitation déjà en place : deux saunas et deux bains froids, trois chambres louées en coliving, un salon intérieur, un jardin avec toile rétractable et un espace de coworking en cours de finition. Clé en main, avec tout l'équipement inclus dans le prix, ainsi que la marque, le site, les réseaux sociaux et la base clients. Pour qui veut exploiter un business wellness, vivre et travailler à Estoril, ou développer une exploitation aux leviers de croissance multiples. Un exploitant présent est nécessaire : ce n'est pas un revenu passif. Les chiffres ci-dessous sont déclarés par le cédant et seront vérifiés en due diligence. Les projets de croissance (hébergement local, deuxième sauna en simultané) dépendent d'autorisations et de travaux, et ne sont pas garantis. Images partiellement retouchées numériquement.",
        "A peaceful retreat a few minutes from the beaches, in Estoril (Cascais), with generous outdoor space and a very international clientele. An operation already in place: two saunas and two ice baths, three rooms rented as coliving, an indoor lounge, a garden with a retractable cover and a coworking space being completed. Turnkey, with all equipment included in the price, plus the brand, website, social media and client base. For anyone who wants to run a wellness business, live and work in Estoril, or develop an operation with several growth levers. An operator on site is needed: this is not passive income. The figures below are declared by the seller and will be verified in due diligence. The growth projects (short-term rental, a second sauna running at the same time) depend on licences and works, and are not guaranteed. Images partly retouched digitally."
      ),
      metrics: [
        { label: tr("Equipamento wellness", "Équipement wellness", "Wellness equipment"), value: tr("2 saunas · 2 banhos de gelo · 2 duches", "2 saunas · 2 bains froids · 2 douches", "2 saunas · 2 ice baths · 2 showers") },
        { label: tr("Quartos", "Chambres", "Rooms"), value: tr("4 (3 arrendados)", "4 (3 louées)", "4 (3 rented)") },
        { label: tr("Espaços", "Espaces", "Spaces"), value: tr("Lounge ~25 m² · jardim ~30 m²", "Salon ~25 m² · jardin ~30 m²", "Lounge ~25 sqm · garden ~30 sqm") },
        { label: tr("Coworking", "Coworking", "Coworking"), value: tr("~10 postos, em conclusão", "~10 postes, en finition", "~10 desks, being completed") },
        { label: tr("Arrendamento", "Bail", "Lease"), value: tr("Em vigor até 2031", "En cours jusqu'en 2031", "In force until 2031") },
      ],
      financials: [
        { label: tr("Renda mensal do imóvel", "Loyer mensuel du bien", "Monthly property rent"), value: "4 500 €" },
        { label: tr("Receita recorrente declarada", "Revenu récurrent déclaré", "Declared recurring revenue"), value: tr("2 640 €/mês (3 quartos 2 040 € · eventos fixos 400 € · professores 200 €)", "2 640 €/mois (3 chambres 2 040 € · événements fixes 400 € · professeurs 200 €)", "€2,640/month (3 rooms €2,040 · fixed events €400 · teachers €200)") },
        { label: tr("Daily booking, valor histórico declarado", "Daily booking, historique déclaré", "Daily booking, declared historical"), value: tr("1 500 a 2 000 €/mês (sessão avulsa 25 €)", "1 500 à 2 000 €/mois (séance à l'unité 25 €)", "€1,500 to €2,000/month (single session €25)") },
        { label: tr("Receita de gestão 2026 (jun / jul / ago)", "Revenu de gestion 2026 (juin / juil. / août)", "Management revenue 2026 (Jun / Jul / Aug)"), value: tr("3 558 / 3 717 / 4 957 € (agosto inclui 450 € a conciliar)", "3 558 / 3 717 / 4 957 € (août inclut 450 € à rapprocher)", "€3,558 / €3,717 / €4,957 (August includes €450 to be reconciled)") },
        { label: tr("Pagamentos online (Stripe), jun a out 2026", "Paiements en ligne (Stripe), juin à oct. 2026", "Online payments (Stripe), Jun to Oct 2026"), value: tr("274 pagamentos · 8 739 € brutos · 1 052 € reembolsados", "274 paiements · 8 739 € bruts · 1 052 € remboursés", "274 payments · €8,739 gross · €1,052 refunded") },
        { label: tr("Custos fixos de referência", "Charges fixes de référence", "Reference fixed costs"), value: tr("5 510 €/mês (renda, eletricidade, água, marketing, manutenção, seguros e contabilidade)", "5 510 €/mois (loyer, électricité, eau, marketing, maintenance, assurances et comptabilité)", "€5,510/month (rent, electricity, water, marketing, maintenance, insurance and accounting)") },
        { label: tr("Cobertura dos custos fixos", "Couverture des charges fixes", "Fixed-cost coverage"), value: tr("48 % (base recorrente) · 75 a 84 % (com daily booking histórico)", "48 % (base récurrente) · 75 à 84 % (avec daily booking historique)", "48% (recurring base) · 75 to 84% (with historical daily booking)") },
      ],
      mapQuery: "Rua Mayer Garção 110, Estoril, Cascais",
      environment: [
        tr("A poucos minutos das praias", "À quelques minutes des plages", "A few minutes from the beaches"),
        tr("Cerca de 20 minutos de Lisboa, com comboio", "Environ 20 minutes de Lisbonne, avec train", "About 20 minutes from Lisbon, with a train line"),
        tr("Comunidade e clientela muito internacionais", "Communauté et clientèle très internationales", "Very international community and clientele"),
      ],
      strengths: [
        tr("Duas saunas e dois banhos de gelo instalados há cerca de 6 meses (investimento declarado pelo cedente: ~26 000 €)", "Deux saunas et deux bains froids installés il y a environ 6 mois (investissement déclaré par le cédant : ~26 000 €)", "Two saunas and two ice baths installed about 6 months ago (seller's declared investment: ~€26,000)"),
        tr("Todos os equipamentos incluídos no preço, com marca, site, redes sociais e base de clientes", "Tout l'équipement inclus dans le prix, avec marque, site, réseaux sociaux et base clients", "All equipment included in the price, with brand, website, social media and client base"),
        tr("Amplos espaços exteriores: jardim com cobertura retrátil, lounge interior e gerador independente", "Grands espaces extérieurs : jardin avec toile rétractable, salon intérieur et groupe électrogène indépendant", "Generous outdoor space: garden with retractable cover, indoor lounge and independent generator"),
        tr("Três quartos arrendados e eventos fixos já geram uma receita recorrente declarada de 2 640 €/mês", "Trois chambres louées et des événements fixes génèrent déjà un revenu récurrent déclaré de 2 640 €/mois", "Three rented rooms and fixed events already generate a declared recurring revenue of €2,640/month"),
        tr("Potencial de crescimento (não garantido): 4.º quarto (625 a 720 €/mês), segunda sauna em simultâneo (600 a 900 €/mês, orçamento E-REDES para 41,4 kVA), coworking e retiros sujeitos a licença", "Potentiel de croissance (non garanti) : 4e chambre (625 à 720 €/mois), deuxième sauna en simultané (600 à 900 €/mois, devis E-REDES pour 41,4 kVA), coworking et retraites soumis à autorisation", "Growth potential (not guaranteed): 4th room (€625 to €720/month), a second sauna running at the same time (€600 to €900/month, E-REDES quote for 41.4 kVA), coworking and retreats subject to licensing"),
        tr("Arrendamento em vigor até 2031. A senhoria declarou (28/10/2026) disponibilidade para a continuidade e para avaliar um novo contrato com o comprador, após reunião; a declaração não constitui autorização definitiva", "Bail en cours jusqu'en 2031. La propriétaire a déclaré (28/10/2026) sa disponibilité pour la continuité et pour étudier un nouveau bail avec l'acquéreur, après rencontre ; cette déclaration ne vaut pas autorisation définitive", "Lease in force until 2031. The landlady stated (28/10/2026) she is open to continuity and to considering a new lease with the buyer after a meeting; the statement is not a final authorisation"),
        tr("Acompanhamento de transição de 30, 60 ou 90 dias proposto pelo cedente", "Accompagnement de transition de 30, 60 ou 90 jours proposé par le cédant", "30, 60 or 90-day handover offered by the seller"),
      ],
      reason: tr("Venda proprietário", "Vente propriétaire", "Owner sale"),
    },
    {
      code: "TK-2026-007",
      type: tr("Restaurante libanês de esquina com esplanada · 169 m² · LX Factory a 250 m", "Restaurant libanais d'angle avec terrasse · 169 m² · à 250 m de LX Factory", "Corner Lebanese restaurant with terrace · 169 sqm · 250 m from LX Factory"),
      zone: tr("Alcântara · Rua Luís de Camões, Lisboa", "Alcântara · Rua Luís de Camões, Lisbonne", "Alcântara · Rua Luís de Camões, Lisbon"),
      kind: "trespasse" as const,
      category: "fb" as const,
      price: "230 000 €",
      ogImage: "https://turnkey.pt/listings/tk-2026-007/og.jpg",
      images: [
        { src: "/listings/tk-2026-007/facade.jpg", alt: tr("Fachada de esquina com esplanada", "Façade d'angle avec terrasse", "Corner façade with terrace") },
        { src: "/listings/tk-2026-007/corner.jpg", alt: tr("Esplanada na esquina, Rua Luís de Camões", "Terrasse d'angle, Rua Luís de Camões", "Corner terrace, Rua Luís de Camões") },
        { src: "/listings/tk-2026-007/cover.jpg", alt: tr("Sala com banco corrido e azulejos", "Salle avec banquette et carreaux de ciment", "Dining room with banquette and patterned tiles") },
        { src: "/listings/tk-2026-007/room.jpg", alt: tr("Sala em open space com luz natural", "Salle en open space avec lumière naturelle", "Open-plan dining room with natural light") },
        { src: "/listings/tk-2026-007/kitchen.jpg", alt: tr("Cozinha equipada com extração de fumos", "Cuisine équipée avec extraction de fumées", "Equipped kitchen with extraction hood") },
        { src: "/listings/tk-2026-007/kitchen2.jpg", alt: tr("Cozinha: forno, bancada refrigerada e passe", "Cuisine : four, plan réfrigéré et passe", "Kitchen: oven, refrigerated counter and pass") },
        { src: "/listings/tk-2026-007/ceiling.jpg", alt: tr("Teto com climatização e iluminação", "Plafond avec climatisation et éclairage", "Ceiling with air conditioning and lighting") },
        { src: "/listings/tk-2026-007/street.jpg", alt: tr("Rua Luís de Camões, Alcântara", "Rua Luís de Camões, Alcântara", "Rua Luís de Camões, Alcântara") },
      ],
      description: tr(
        "Esquina. Esplanada. 60 lugares sentados (40 no interior e 20 na esplanada), 169 m² ao nível da rua, a 250 m da LX Factory. Um restaurante libanês com 4,8/5 no Google e mais de 300 avaliações, pronto para quem quiser assumir as chaves e abrir. Cozinha refeita e equipada, climatização, extração de fumos, sala remodelada com mobiliário e equipamento novos. Licença Jogos Santa Casa já instalada: uma receita complementar sem investimento. Alcântara reúne hotéis, escritórios, coworking e o fluxo turístico e criativo da LX Factory, e este é um dos poucos espaços de esquina com esplanada à escala de 169 m². Aberto de terça a sábado, ao almoço e ao jantar (12h–15h e 19h–22h): um ritmo que deixa o domingo e a segunda-feira livres. Arrendamento até março de 2031, renda de 1 200 €/mês (atualização anual legal).",
        "Angle. Terrasse. 60 couverts assis (40 en salle, 20 en terrasse), 169 m² de plain-pied, à 250 m de LX Factory. Un restaurant libanais noté 4,8/5 sur Google pour plus de 300 avis, prêt pour celui qui veut prendre les clés et ouvrir. Cuisine refaite et équipée, climatisation, extraction de fumées, salle rénovée avec mobilier et équipement neufs. Licence Jogos Santa Casa déjà en place : un revenu complémentaire sans investissement. Alcântara concentre hôtels, bureaux, coworking et le flux touristique et créatif de LX Factory, et les emplacements d'angle avec terrasse sur 169 m² y sont rares. Ouvert du mardi au samedi, midi et soir (12h–15h et 19h–22h) : un rythme qui laisse dimanche et lundi libres. Bail jusqu'en mars 2031, loyer de 1 200 €/mois (actualisation annuelle légale).",
        "Corner. Terrace. 60 seats (40 indoors, 20 on the terrace), 169 sqm at street level, 250 m from LX Factory. A Lebanese restaurant rated 4.8/5 on Google across 300+ reviews, ready for whoever wants to take the keys and open. Refitted, equipped kitchen, air conditioning, extraction, renovated dining room with new furniture and equipment. Jogos Santa Casa licence already in place: an extra revenue line with no investment. Alcântara brings together hotels, offices, coworking and the tourist and creative flow of LX Factory, and corner units with a terrace at 169 sqm are rare there. Open Tuesday to Saturday, lunch and dinner (12–3 pm and 7–10 pm): a rhythm that leaves Sunday and Monday free. Lease until March 2031, rent €1,200/month (legal annual update)."
      ),
      metrics: [
        { label: tr("Área", "Surface", "Area"), value: tr("169 m² brutos (163 m² úteis)", "169 m² bruts (163 m² utiles)", "169 sqm gross (163 sqm usable)") },
        { label: tr("Lugares sentados", "Places assises", "Seating"), value: tr("60 (40 interior + 20 esplanada)", "60 (40 en salle + 20 en terrasse)", "60 (40 indoor + 20 terrace)") },
        { label: tr("Horário", "Horaires", "Opening hours"), value: tr("Ter–Sáb · 12h–15h e 19h–22h", "Mar–Sam · 12h–15h et 19h–22h", "Tue–Sat · 12–3 pm and 7–10 pm") },
        { label: tr("Certificado energético", "Certificat énergétique", "Energy rating"), value: tr("Propriedade isenta", "Propriété exemptée", "Exempt property") },
        { label: tr("Volume de negócios", "Chiffre d'affaires", "Turnover"), value: tr("Sob consulta", "Sur demande", "On request") },
      ],
      financials: [
        { label: tr("Renda mensal", "Loyer mensuel", "Monthly rent"), value: "1 200 €" },
        { label: tr("Honorários de intermediação", "Honoraires d'intermédiation", "Agency fee"), value: "6 900 €" },
      ],
      mapQuery: "Rua Luís de Camões, Alcântara, Lisboa",
      mapLat: 38.7030,
      mapLng: -9.1817,
      nearbyShops: tr("LX Factory, hotéis, escritórios, coworking e restauração", "LX Factory, hôtels, bureaux, coworking et restauration", "LX Factory, hotels, offices, coworking and restaurants"),
      environment: [
        tr("Zona turística e criativa", "Quartier touristique et créatif", "Tourist and creative district"),
        tr("LX Factory a ~250 m", "LX Factory à ~250 m", "LX Factory ~250 m away"),
        tr("Hotéis e escritórios nas proximidades", "Hôtels et bureaux à proximité", "Hotels and offices nearby"),
      ],
      strengths: [
        tr("Esquina com esplanada: máxima visibilidade, duas frentes para a rua", "Angle avec terrasse : visibilité maximale, deux façades sur la rue", "Corner with terrace: maximum visibility, two street frontages"),
        tr("4,8/5 no Google, mais de 300 avaliações: clientela e reputação já construídas", "4,8/5 sur Google, plus de 300 avis : clientèle et réputation déjà construites", "4.8/5 on Google, 300+ reviews: customers and reputation already built"),
        tr("Cozinha refeita e sala remodelada, mobiliário e equipamento novos: nada a investir para abrir", "Cuisine refaite et salle rénovée, mobilier et équipement neufs : rien à investir pour ouvrir", "Refitted kitchen and renovated room, new furniture and equipment: nothing to invest to open"),
        tr("Climatização e extração de fumos já instaladas", "Climatisation et extraction de fumées déjà installées", "Air conditioning and extraction already installed"),
        tr("Licença Jogos Santa Casa: receita complementar", "Licence Jogos Santa Casa : revenu complémentaire", "Jogos Santa Casa licence: extra revenue line"),
        tr("A 250 m da LX Factory, entre hotéis, escritórios e coworking", "À 250 m de LX Factory, entre hôtels, bureaux et coworking", "250 m from LX Factory, among hotels, offices and coworking"),
        tr("60 lugares sentados (40 no interior, 20 na esplanada) em 169 m² ao nível da rua", "60 couverts assis (40 en salle, 20 en terrasse) sur 169 m² de plain-pied", "60 seats (40 indoors, 20 on the terrace) across 169 sqm at street level"),
        tr("Aberto de terça a sábado, almoço e jantar: domingo e segunda livres", "Ouvert du mardi au samedi, midi et soir : dimanche et lundi libres", "Open Tuesday to Saturday, lunch and dinner: Sunday and Monday free"),
        tr("Arrendamento até março de 2031, renda de 1 200 €/mês", "Bail jusqu'en mars 2031, loyer de 1 200 €/mois", "Lease until March 2031, rent €1,200/month"),
      ],
      reason: tr("Cessão pelos sócios", "Cession par les associés", "Sale by the partners"),
    },
    {
      code: "TK-2026-006",
      type: tr("Salão de manicure e pedicure (loja de esquina)", "Salon de manucure et pédicure (local d'angle)", "Nail & pedicure salon (corner unit)"),
      zone: tr("Rua do Poço dos Negros 77 · Santa Catarina, Lisboa", "Rua do Poço dos Negros 77 · Santa Catarina, Lisbonne", "Rua do Poço dos Negros 77 · Santa Catarina, Lisbon"),
      kind: "trespasse" as const,
      category: "commerce" as const,
      price: "70 000 €",
      ogImage: "https://turnkey.pt/listings/tk-2026-006/og.jpg",
      images: [
        { src: "/listings/tk-2026-006/facade.jpg", alt: tr("Fachada de esquina, Rua do Poço dos Negros", "Façade d'angle, Rua do Poço dos Negros", "Corner façade, Rua do Poço dos Negros") },
        { src: "/listings/tk-2026-006/cover.jpg", alt: tr("Sala com duas montras e coluna de ferro", "Salle avec deux vitrines et colonne en fonte", "Room with two shop windows and a cast-iron column") },
        { src: "/listings/tk-2026-006/entrance.jpg", alt: tr("Entrada pela esquina e zulejos", "Entrée d'angle et zelliges", "Corner entrance and glazed tiles") },
        { src: "/listings/tk-2026-006/banquette.jpg", alt: tr("Banco corrido e postos de trabalho", "Banquette et postes de travail", "Bench seating and work stations") },
        { src: "/listings/tk-2026-006/tables.jpg", alt: tr("Mesas de manicure em latão e mármore", "Tables de manucure en laiton et marbre", "Brass and marble manicure tables") },
        { src: "/listings/tk-2026-006/counter.jpg", alt: tr("Estantes e bancada com lavatório", "Étagères et plan de travail avec évier", "Shelving and counter with sink") },
        { src: "/listings/tk-2026-006/shelves.jpg", alt: tr("Estantes integradas e acesso ao WC", "Étagères intégrées et accès aux WC", "Built-in shelving and access to the WC") },
        { src: "/listings/tk-2026-006/door.jpg", alt: tr("Porta envidraçada sobre a rua", "Porte vitrée sur la rue", "Glazed door onto the street") },
        { src: "/listings/tk-2026-006/plan.jpg", alt: tr("Planta do espaço", "Plan du local", "Floor plan") },
      ],
      description: tr(
        "Loja de esquina com grandes montras e dupla exposição, no bairro criativo de Santa Catarina, entre Santos, o Cais do Sodré e o Bairro Alto. Uma zona onde cafés de especialidade, brunch, mercearias gourmet, galerias e lojas de design convivem lado a lado, com o Miradouro de Santa Catarina por perto. Hoje funciona como salão de manicure e pedicure, com clientela, redes sociais e marcações online, e pode ser retomado tal como está. O local já foi utilizado como bar e presta-se a outros conceitos (estética, café, pastelaria, gelataria, bar, take-away, restaurante, ateliê ou concept store), sujeito a licenciamento e à autorização do senhorio e do condomínio.",
        "Local d'angle avec grandes baies vitrées et double exposition, dans le quartier créatif de Santa Catarina, entre Santos, Cais do Sodré et le Bairro Alto. Une zone où cafés de spécialité, brunchs, épiceries fines, galeries et boutiques de design se côtoient, avec le Miradouro de Santa Catarina à proximité. Il accueille aujourd'hui un salon de manucure et pédicure, avec clientèle, réseaux sociaux et réservation en ligne, et peut être repris tel quel. Le local a déjà été utilisé comme bar et se prête à d'autres concepts (esthétique, café, pâtisserie, glacier, bar, vente à emporter, restaurant, atelier ou concept store), sous réserve d'autorisation administrative et de l'accord du propriétaire et de la copropriété.",
        "Corner unit with large windows and dual exposure, in the creative Santa Catarina district, between Santos, Cais do Sodré and Bairro Alto. An area where specialty cafés, brunch spots, gourmet grocers, galleries and design shops sit side by side, with the Santa Catarina viewpoint nearby. Today a nail and pedicure salon with a client base, social media and online booking, it can be taken over as it is. The space has been used as a bar before and suits other concepts (beauty, café, pastry shop, gelateria, bar, take-away, restaurant, studio or concept store), subject to licensing and landlord and condominium approval."
      ),
      metrics: [
        { label: tr("Área", "Surface", "Area"), value: tr("57 m² brutos (~35 m² úteis)", "57 m² bruts (~35 m² utiles)", "57 sqm gross (~35 sqm usable)") },
        { label: tr("Certificado energético", "Certificat énergétique", "Energy rating"), value: "B-" },
      ],
      financials: [
        { label: tr("Renda mensal", "Loyer mensuel", "Monthly rent"), value: "1 200 €" },
        { label: tr("Honorários de intermediação", "Honoraires d'intermédiation", "Agency fee"), value: "4 000 €" },
      ],
      mapQuery: "Rua do Poço dos Negros 77, Lisboa",
      nearbyShops: tr("Cafés de especialidade, brunch, mercearias gourmet, galerias e lojas de design", "Cafés de spécialité, brunchs, épiceries fines, galeries et boutiques de design", "Specialty cafés, brunch spots, gourmet grocers, galleries and design shops"),
      environment: [
        tr("Bairro criativo", "Quartier créatif", "Creative district"),
        tr("Perto do Miradouro de Santa Catarina", "Proche du Miradouro de Santa Catarina", "Near the Santa Catarina viewpoint"),
      ],
      strengths: [
        tr("Esquina com dupla exposição e grandes montras, muita luz natural", "Angle avec double exposition et grandes baies vitrées, beaucoup de lumière", "Corner with dual exposure and large windows, plenty of natural light"),
        tr("Rés-do-chão com entrada direta pela rua e WC próprio", "Rez-de-chaussée avec entrée directe sur la rue et WC privatif", "Ground floor with direct street entrance and private WC"),
        tr("Atividade de beleza em funcionamento, com marcações online", "Activité beauté en fonctionnement, avec réservation en ligne", "Running beauty business with online booking"),
        tr("Espaço aberto a outros conceitos: café, gelataria, bar ou restaurante (sujeito a licenciamento)", "Local ouvert à d'autres concepts : café, glacier, bar ou restaurant (sous réserve d'autorisation)", "Space open to other concepts: café, gelateria, bar or restaurant (subject to licensing)"),
        tr("Já utilizado como bar", "Déjà utilisé comme bar", "Previously used as a bar"),
        tr("Zona criativa e muito procurada de Lisboa", "Quartier créatif très recherché de Lisbonne", "Creative, sought-after Lisbon district"),
      ],
      reason: tr("Venda proprietário", "Vente propriétaire", "Owner sale"),
    },
    {
      code: "TK-2026-005",
      type: tr("Restaurante de tapas", "Restaurant de tapas", "Tapas restaurant"),
      zone: tr("Chaves · Norte de Portugal", "Chaves · nord du Portugal", "Chaves · Northern Portugal"),
      kind: "trespasse" as const,
      category: "fb" as const,
      sold: true,
      ogImage: "https://turnkey.pt/listings/tk-2026-005/og.jpg",
      description: tr(
        "No coração do centro histórico de Chaves, um restaurante de tapas que é também galeria de arte. Paredes de granito à vista, vigas de madeira, balcão em mármore e cozinha à vista da sala criam um ambiente quente e autêntico, onde quadros e cerâmicas fazem parte da experiência. São 80 m² e 48 lugares no interior, em duas salas distintas, com cozinha equipada e equipamento da empresa incluído. Aberto desde junho de 2026, é um conceito com identidade própria, pronto a ser continuado por quem quiser explorar um espaço com carácter.",
        "Au cœur du centre historique de Chaves, un restaurant de tapas qui est aussi une galerie d'art. Murs en granit apparent, poutres en bois, comptoir en marbre et cuisine visible depuis la salle créent une ambiance chaleureuse et authentique, où tableaux et céramiques font partie de l'expérience. Soit 80 m² et 48 couverts en salle, répartis en deux espaces distincts, avec cuisine équipée et matériel de la société inclus. Ouvert depuis juin 2026, un concept à l'identité forte, prêt à être poursuivi par un exploitant qui cherche un lieu de caractère.",
        "In the heart of Chaves' historic centre, a tapas restaurant that is also an art gallery. Exposed granite walls, wooden beams, a marble bar and a kitchen visible from the dining room create a warm, authentic atmosphere, where paintings and ceramics are part of the experience. 80 sqm with 48 indoor seats across two distinct rooms, with an equipped kitchen and company equipment included. Open since June 2026, a concept with a strong identity, ready to be carried on by an operator looking for a space with character."
      ),
      images: [
        { src: "/listings/tk-2026-005/facade.jpg", alt: tr("Fachada do restaurante", "Façade du restaurant", "Restaurant façade") },
        { src: "/listings/tk-2026-005/cover.jpg", alt: tr("Sala com quadros e paredes de pedra", "Salle aux tableaux et murs en pierre", "Dining room with paintings and stone walls") },
        { src: "/listings/tk-2026-005/room.jpg", alt: tr("Sala em pedra à vista com aparador e candeeiro", "Salle en pierre apparente avec buffet et lampe", "Stone dining room with sideboard and lamp") },
        { src: "/listings/tk-2026-005/table.jpg", alt: tr("Mesa posta junto à pedra à vista", "Table dressée contre la pierre apparente", "Set table against exposed stone") },
        { src: "/listings/tk-2026-005/window.jpg", alt: tr("Mesa junto à janela com cortinas", "Table près de la fenêtre aux voilages", "Table by the window with sheer curtains") },
        { src: "/listings/tk-2026-005/ceramics.jpg", alt: tr("Cerâmicas expostas", "Céramiques exposées", "Displayed ceramics") },
        { src: "/listings/tk-2026-005/art.jpg", alt: tr("Mesa comprida e quadro de arte", "Longue table et tableau d'art", "Long table and artwork") },
        { src: "/listings/tk-2026-005/round.jpg", alt: tr("Mesa redonda em madeira e quadros", "Table ronde en bois et tableaux", "Round wooden table and paintings") },
      ],
      metrics: [
        { label: tr("Área", "Surface", "Area"), value: "80 m²" },
        { label: tr("Capacidade", "Capacité", "Capacity"), value: tr("48 lugares (interior)", "48 couverts (intérieur)", "48 seats (indoor)") },
        { label: tr("Volume de negócios", "Chiffre d'affaires", "Turnover"), value: tr("Sob consulta", "Sur demande", "On request") },
        { label: tr("Certificado energético", "Certificat énergétique", "Energy rating"), value: "C" },
      ],
      environment: [
        tr("Centro histórico", "Centre historique", "Historic centre"),
        tr("Perto da fronteira com a Galiza", "Proche de la frontière galicienne", "Close to the Galician border"),
      ],
      strengths: [
        tr("Conceito diferente: tapas e galeria de arte, com quadros e cerâmicas integrados", "Concept singulier : tapas et galerie d'art, tableaux et céramiques intégrés", "Distinctive concept: tapas and art gallery, with paintings and ceramics built in"),
        tr("Pedra à vista, vigas de madeira e balcão em mármore: um espaço com carácter", "Pierre apparente, poutres en bois et comptoir en marbre : un lieu de caractère", "Exposed stone, wooden beams and a marble bar: a space with character"),
        tr("48 lugares no interior, cozinha equipada e equipamento da empresa incluído", "48 couverts en salle, cuisine équipée et matériel de la société inclus", "48 indoor seats, equipped kitchen and company equipment included"),
        tr("Centro histórico de Chaves, perto da fronteira com a Galiza; aberto desde junho de 2026", "Centre historique de Chaves, proche de la frontière galicienne ; ouvert depuis juin 2026", "Historic centre of Chaves, close to the Galician border; open since June 2026"),
      ],
      reason: tr("Cedente a deixar Portugal", "Départ du Portugal de la cédante", "Seller relocating abroad"),
    },
    {
      code: "TK-2026-002",
      type: tr("Cabeleireiro / Salão", "Salon de coiffure", "Hair salon"),
      zone: tr("Eixo Amoreiras / Marquês de Pombal", "Axe Amoreiras / Marquês de Pombal", "Amoreiras / Marquês de Pombal axis"),
      kind: "trespasse" as const,
      category: "commerce" as const,
      price: "250 000 €",
      ogImage: "https://turnkey.pt/listings/tk-2026-002/og.jpg",
      description: tr(
        "Salão de cabeleireiro instalado há mais de 15 anos no eixo Amoreiras / Marquês de Pombal, uma zona que combina escritórios, residencial e forte fluxo pedonal. Os 240 m² distribuem-se por dois pisos: rés-do-chão com receção, postos de trabalho e lavatórios, e um piso dedicado a tratamentos com sala de spa/massagem. A equipa de 7 pessoas está pronta para continuar a atividade sem interrupção, com equipamento recente de marcas premium. Clientela fiel e faturação regular e constante, com forte perspetiva de evolução.",
        "Salon de coiffure installé depuis plus de 15 ans sur l'axe Amoreiras / Marquês de Pombal, un quartier qui mêle bureaux, résidentiel et fort passage piéton. Les 240 m² se répartissent sur deux niveaux : rez-de-chaussée avec réception, postes de coiffure et bacs à shampoing, et un étage dédié aux soins avec salle de spa/massage. L'équipe de 7 personnes est en place et prête à poursuivre l'activité sans interruption, avec un équipement récent de marques premium. Clientèle fidèle et facturation régulière et constante, avec une forte perspective d'évolution.",
        "Hair salon established for over 15 years on the Amoreiras / Marquês de Pombal axis, a district combining offices, residential and high foot traffic. The 240 sqm span two floors: ground floor with reception, styling stations and wash basins, and an upper floor dedicated to treatments with a spa/massage room. The 7-person team is in place and ready to continue operating without interruption, with recent premium-brand equipment. Loyal clientele with regular, steady billing and strong growth potential."
      ),
      images: [
        { src: "/listings/tk-2026-002/amoreiras.jpg", alt: tr("Zona das Amoreiras", "Quartier des Amoreiras", "Amoreiras area") },
        { src: "/listings/tk-2026-002/cover.jpg", alt: tr("Receção", "Réception", "Reception") },
        { src: "/listings/tk-2026-002/stairs.jpg", alt: tr("Entrada e receção, dois pisos", "Entrée et réception, deux étages", "Entrance and reception, two floors") },
        { src: "/listings/tk-2026-002/station.jpg", alt: tr("Posto de trabalho individual", "Poste de travail individuel", "Individual styling station") },
        { src: "/listings/tk-2026-002/row.jpg", alt: tr("Sala de corte com luz natural", "Salle de coupe avec lumière naturelle", "Styling room with natural light") },
        { src: "/listings/tk-2026-002/spa.jpg", alt: tr("Sala de tratamento / spa", "Salle de soin / spa", "Treatment / spa room") },
        { src: "/listings/tk-2026-002/lounge.jpg", alt: tr("Espaço de espera", "Espace d'attente", "Waiting area") },
        { src: "/listings/tk-2026-002/wash.jpg", alt: tr("Zona de lavagem", "Zone de lavage", "Wash station") },
      ],
      metrics: [
        { label: tr("Área (r/c + 1º andar)", "Surface (rdc + étage)", "Area (ground + 1st floor)"), value: "240 m² (90 m² + 150 m²)" },
        { label: tr("Volume de negócios", "Chiffre d'affaires", "Turnover"), value: tr("~400 000 €/ano", "~400 000 €/an", "~€400,000/year") },
        { label: tr("Certificado energético", "Certificat énergétique", "Energy rating"), value: "B" },
      ],
      financials: [
        { label: tr("Renda mensal", "Loyer mensuel", "Monthly rent"), value: "3 950 €" },
        { label: tr("Honorários de intermediação", "Honoraires d'intermédiation", "Agency fee"), value: "12 500 €" },
      ],
      mapQuery: "Amoreiras, Lisboa",
      mapLat: 38.7237,
      mapLng: -9.1634,
      metro: tr("Rato / Marquês de Pombal (~15 min a pé)", "Rato / Marquês de Pombal (~15 min à pied)", "Rato / Marquês de Pombal (~15 min walk)"),
      nearbyShops: tr("Comércio de proximidade: centro comercial, bancos, farmácias, restauração", "Commerces de proximité : centre commercial, banques, pharmacies, restauration", "Nearby amenities: shopping center, banks, pharmacies, restaurants"),
      environment: [
        tr("Zona de escritórios", "Quartier de bureaux", "Office area"),
        tr("Zona residencial", "Quartier résidentiel", "Residential area"),
        tr("Fluxo pedonal elevado", "Flux piéton important", "High foot traffic"),
      ],
      strengths: [
        tr("Equipa de 7 pessoas pronta a continuar", "Équipe de 7 personnes prête à continuer", "7-person team ready to stay"),
        tr("Contrato de arrendamento estável há mais de 15 anos", "Bail stable depuis plus de 15 ans", "Stable lease for over 15 years"),
        tr("Pronto a funcionar, sem obras necessárias", "Clé en main, aucuns travaux nécessaires", "Turnkey, no renovation needed"),
        tr("Equipamento premium incluído (Davines, Kevin Murphy)", "Équipement premium inclus (Davines, Kevin Murphy)", "Premium equipment included (Davines, Kevin Murphy)"),
        tr("Sala de spa/massagem dedicada no 1º andar", "Salle de spa/massage dédiée à l'étage", "Dedicated spa/massage room on the upper floor"),
        tr("Localização central, a 15 min a pé do Rato / Marquês de Pombal", "Emplacement central, à 15 min à pied du Rato / Marquês de Pombal", "Central location, 15-minute walk from Rato / Marquês de Pombal"),
        tr("Certificado energético B", "Certificat énergétique B", "Energy rating B"),
        tr("Clientela fidelizada ao longo de mais de 15 anos", "Clientèle fidélisée depuis plus de 15 ans", "Loyal clientele built over more than 15 years"),
      ],
      reason: tr("Transmissão de propriedade", "Transmission de propriété", "Ownership transition"),
    },
    {
      code: "TK-2026-003",
      type: tr("Restaurante com esplanadas", "Restaurant avec terrasses", "Restaurant with terraces"),
      zone: tr("Graça / Lisboa Centro", "Graça / Lisbonne Centre", "Graça / Central Lisbon"),
      kind: "trespasse" as const,
      category: "fb" as const,
      description: tr(
        "Restaurante com esplanadas no coração da Graça, um dos bairros mais vivos do centro histórico de Lisboa. Capacidade total de cerca de 90 lugares, distribuídos entre esplanada de rua, sala interior e jardim interior — uma combinação rara para este tipo de morada.",
        "Restaurant avec terrasses au cœur de Graça, l'un des quartiers les plus vivants du centre historique de Lisbonne. Capacité totale d'environ 90 couverts, répartis entre terrasse de rue, salle intérieure et jardin intérieur — une combinaison rare pour ce type d'adresse.",
        "Restaurant with terraces in the heart of Graça, one of the liveliest neighborhoods in Lisbon's historic center. Total capacity of about 90 seats, spread across a street terrace, an indoor room and an indoor garden — a rare combination for this kind of address."
      ),
      metrics: [
        { label: tr("Capacidade total", "Capacité totale", "Total capacity"), value: tr("~90 lugares", "~90 places", "~90 seats") },
        { label: tr("Preço", "Prix", "Price"), value: tr("Sob consulta", "Sur demande", "On request") },
      ],
      strengths: [
        tr("Esplanada de rua (10 lugares)", "Terrasse de rue (10 places)", "Street terrace (10 seats)"),
        tr("Sala interior 50 lugares", "Salle intérieure 50 places", "Indoor room 50 seats"),
        tr("Jardim interior 30 lugares", "Jardin intérieur 30 places", "Indoor garden 30 seats"),
        tr("Localização central na Graça, grande visibilidade", "Emplacement central à Graça, forte visibilité", "Central Graça location, high visibility"),
        tr("Três espaços distintos para modular a exploração", "Trois espaces distincts pour moduler l'exploitation", "Three distinct spaces to flex the operation"),
      ],
      reason: tr("Reorientação profissional", "Réorientation professionnelle", "Career change"),
    },
    {
      code: "TK-2026-004",
      type: tr("Paredes comerciais (loja)", "Murs commerciaux (local)", "Commercial walls (unit)"),
      zone: tr("Alcântara / Lisboa", "Alcântara / Lisbonne", "Alcântara / Lisbon"),
      kind: "walls" as const,
      category: "atypical" as const,
      description: tr(
        "Paredes comerciais de 80 m² em Alcântara, bairro lisboeta em plena revalorização. Um investimento imobiliário puro, sem exploração a retomar, com potencial de rendimento locativo interessante a médio prazo.",
        "Murs commerciaux de 80 m² à Alcântara, quartier lisboète en pleine revalorisation. Un investissement immobilier pur, sans exploitation à reprendre, avec un potentiel de rendement locatif intéressant à moyen terme.",
        "Commercial walls of 80 sqm in Alcântara, a Lisbon district undergoing strong revaluation. A pure real-estate investment with no business to take over, offering attractive medium-term rental yield potential."
      ),
      metrics: [
        { label: tr("Área", "Surface", "Area"), value: "80 m²" },
        { label: tr("Preço", "Prix", "Price"), value: tr("Sob consulta", "Sur demande", "On request") },
      ],
      strengths: [
        tr("Investimento imobiliário puro", "Investissement immobilier pur", "Pure real-estate investment"),
        tr("Rendimento locativo potencial", "Rendement locatif potentiel", "Rental yield potential"),
        tr("Zona em revalorização", "Quartier en revalorisation", "Area in revaluation"),
        tr("Sem exploração a retomar, liberdade total de arrendatário", "Aucune exploitation à reprendre, liberté totale sur le locataire", "No business to take over, full freedom on tenant choice"),
      ],
      reason: tr("Venda proprietário", "Vente propriétaire", "Owner sale"),
    },
  ];
}
