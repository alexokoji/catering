const u = (id: string) =>
  `https://images.unsplash.com/${id}?fm=jpg&q=80&w=1600&auto=format&fit=crop`;

export const images = {
  hero: u("photo-1665332195309-9d75071138f0"), // jollof rice spread
  heroAlt: u("photo-1577308856961-8e9ec50d0c67"), // buffet catering
  jollof: u("photo-1665332195309-9d75071138f0"),
  jollofAlt: u("photo-1664992960082-0ea299a9c53e"),
  suya: u("photo-1604329760661-e71dc83f8f26"),
  suyaAlt: u("photo-1537372023620-37161b1ad8ac"),
  buffetSpread: u("photo-1601313054987-42af9d8ac8ae"),
  buffetTable: u("photo-1611487345729-197b608d9357"),
  buffetServing: u("photo-1643146001775-92cab5e7a88a"),
  smallChops: u("photo-1561881660-d1964f853130"),
  chef: u("photo-1610851467843-fe4a65aea9c0"),
  chefPlating: u("photo-1636447155412-d57350005073"),
  owambeParty: u("photo-1509099955921-f0b4ed0c175c"),
  eventDecor: u("photo-1660675133902-acd1b057f75d"),
  eventTable: u("photo-1604212563354-546134b8004f"),
  weddingSetup: u("photo-1604212561903-5ca7f041c58b"),
  platedFood: u("photo-1666190092689-e3968aa0c32c"),
  ricePlate: u("photo-1569058242252-623df46b5025"),
};
