export type RamenShop = {
  id: string
  name: string
  address: string
  hours: string
  tabelogScore: number
  popularItem: string
  priceRange: string
  tabelogUrl: string
  googleMapUrl: string
  position: [number, number]
}

export const kinshichoStation: [number, number] = [35.69684, 139.81354]

export const ramenShops: RamenShop[] = [
  {
    id: 'mengyo',
    name: '真鯛らーめん 麺魚 錦糸町本店',
    address: '東京都墨田区江東橋2-8-8 パークサイドマンション 1F',
    hours: '11:00-21:00',
    tabelogScore: 3.72,
    popularItem: '真鯛らーめん',
    priceRange: '1,000-1,500円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=真鯛らーめん+麺魚+錦糸町本店',
    position: [35.69478, 139.81277],
  },
  {
    id: 'mankitsuken',
    name: '中華そば 満鶏軒',
    address: '東京都墨田区江東橋2-5-3',
    hours: '11:00-21:00',
    tabelogScore: 3.68,
    popularItem: '鴨中華そば',
    priceRange: '1,000-1,500円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=中華そば+満鶏軒+錦糸町',
    position: [35.69451, 139.8118],
  },
  {
    id: 'saichi',
    name: '麺や 佐市',
    address: '東京都墨田区錦糸4-6-9 小川ビル 1F',
    hours: '11:30-23:00',
    tabelogScore: 3.55,
    popularItem: '牡蠣拉麺',
    priceRange: '1,000-1,500円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=麺や+佐市+錦糸町',
    position: [35.69802, 139.81438],
  },
  {
    id: 'nakagawa-kai',
    name: '麺屋 中川會 錦糸町店',
    address: '東京都墨田区江東橋4-30-15',
    hours: '11:30-15:00 / 18:00-22:00',
    tabelogScore: 3.49,
    popularItem: '濃厚魚介つけ麺',
    priceRange: '1,000-1,500円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=麺屋+中川會+錦糸町店',
    position: [35.69498, 139.81769],
  },
  {
    id: 'ryu',
    name: '麺屋りゅう',
    address: '東京都墨田区太平3-12-3',
    hours: '11:30-15:00 / 18:00-22:30',
    tabelogScore: 3.38,
    popularItem: '特製らーめん',
    priceRange: '900-1,300円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=麺屋りゅう+錦糸町',
    position: [35.70139, 139.81372],
  },
  {
    id: 'sanshiki',
    name: '錦糸町中華そば さん式',
    address: '東京都墨田区太平4-2-1 都営太平南アパート 1F',
    hours:
      '火-金 11:00-15:00 / 17:30-21:30、土日 11:00-21:30、月曜定休',
    tabelogScore: 3.66,
    popularItem: 'イカと煮干しの中華そば',
    priceRange: '1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13273142/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=錦糸町中華そば+さん式',
    position: [35.70204, 139.81565],
  },
  {
    id: 'yokaromon',
    name: 'とんこつラーメン よかろうもん',
    address: '東京都墨田区緑3-17-8',
    hours: '火-日 11:30-15:00 / 18:00-翌3:00、月曜定休',
    tabelogScore: 3.6,
    popularItem: 'とんこつラーメン',
    priceRange: '昼 ～999円 / 夜 2,000-2,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13018004/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=とんこつラーメン+よかろうもん',
    position: [35.69439, 139.80569],
  },
  {
    id: 'okawashun',
    name: '長男、おかわしゅん',
    address: '東京都墨田区錦糸1-8-12',
    hours: '平日 11:00-15:00 / 17:30-23:00、土日祝 11:00-23:00',
    tabelogScore: 3.6,
    popularItem: '油そば',
    priceRange: '1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13286431/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=長男、おかわしゅん+錦糸町',
    position: [35.69842, 139.81071],
  },
  {
    id: 'sankai',
    name: '喜多方食堂 山海',
    address: '東京都墨田区太平3-9-9 1F',
    hours: '月火木金 7:00-14:00、土日祝 7:00-14:30、水曜定休',
    tabelogScore: 3.59,
    popularItem: '喜多方ラーメン',
    priceRange: '昼 ～999円 / 夜 1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13254321/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=喜多方食堂+山海+錦糸町',
    position: [35.7005, 139.81332],
  },
  {
    id: 'naritake',
    name: 'なりたけ TOKYO 錦糸町店',
    address: '東京都墨田区錦糸3-3-2',
    hours: '月火木金土日 11:00-翌3:00、水曜定休',
    tabelogScore: 3.58,
    popularItem: '醤油もやしらーめん',
    priceRange: '1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13116484/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=なりたけ+TOKYO+錦糸町店',
    position: [35.69766, 139.81418],
  },
  {
    id: 'shakishaki',
    name: 'タンメンしゃきしゃき 錦糸町本店',
    address: '東京都墨田区錦糸3-3-3',
    hours: '月-土 11:00-23:30、日祝 11:00-22:00',
    tabelogScore: 3.59,
    popularItem: 'タンメン',
    priceRange: '～999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13078673/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=タンメンしゃきしゃき+錦糸町本店',
    position: [35.69771, 139.81429],
  },
  {
    id: 'daihado',
    name: '炭火焼濃厚中華そば 大覇道',
    address: '東京都墨田区江東橋3-12-8 O.T.Kビル 1F',
    hours:
      '月-木 11:00-15:30 / 17:00-22:00、金祝前日 11:00-15:30 / 17:00-翌1:00、土日祝 11:00-22:00',
    tabelogScore: 3.57,
    popularItem: '炭火焼濃厚中華そば',
    priceRange: '1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13280056/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=炭火焼濃厚中華そば+大覇道',
    position: [35.69543, 139.8144],
  },
  {
    id: 'himuro',
    name: '北海道ラーメンひむろ 錦糸町店',
    address: '東京都墨田区錦糸3-4-9 ジョッコビル 1F',
    hours: '月-土 11:00-翌4:00、日祝 11:00-翌2:00',
    tabelogScore: 3.46,
    popularItem: '札幌味噌ラーメン',
    priceRange: '～999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13025308/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=北海道ラーメンひむろ+錦糸町店',
    position: [35.6979, 139.81441],
  },
  {
    id: 'hayashida',
    name: 'らぁ麺 はやし田 錦糸町店',
    address: '東京都墨田区江東橋3-13-1 KS15ビル 1F',
    hours: '10:00-23:00',
    tabelogScore: 3.22,
    popularItem: '特製醤油らぁ麺',
    priceRange: '～999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13287934/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=らぁ麺+はやし田+錦糸町店',
    position: [35.69574, 139.81397],
  },
  {
    id: 'menya-asahi',
    name: '麺屋 旭 錦糸町店',
    address: '東京都墨田区江東橋2-17-2',
    hours: '10:00-23:00',
    tabelogScore: 3.36,
    popularItem: '横浜家系ラーメン',
    priceRange: '1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13320396/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=麺屋+旭+錦糸町店',
    position: [35.69523, 139.81219],
  },
  {
    id: 'bunokiwami',
    name: '家系 武の極み',
    address: '東京都墨田区錦糸3-4-12',
    hours: '月水木金土日 11:00-15:45 / 17:00-翌1:00、火曜定休',
    tabelogScore: 3.5,
    popularItem: '家系ラーメン',
    priceRange: '～999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13242135/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=家系+武の極み+錦糸町',
    position: [35.69792, 139.81415],
  },
  {
    id: 'tomato-men',
    name: '太陽のトマト麺 錦糸町本店',
    address: '東京都墨田区江東橋1-11-8 昭和第一ビル 1F',
    hours: '11:00-23:00',
    tabelogScore: 3.18,
    popularItem: '太陽のチーズラーメン',
    priceRange: '1,000-1,999円',
    tabelogUrl: 'https://tabelog.com/tokyo/A1312/A131201/13045982/',
    googleMapUrl:
      'https://www.google.com/maps/search/?api=1&query=太陽のトマト麺+錦糸町本店',
    position: [35.69456, 139.81062],
  },
]

export const visibleRamenShops = ramenShops.filter(
  (shop) => shop.tabelogScore >= 3.0,
)
