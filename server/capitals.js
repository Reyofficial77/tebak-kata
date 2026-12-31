'use strict';
// Pasangan negara-ibu kota dicek ke https://en.wikipedia.org/wiki/List_of_national_capitals (salinan 14 Des 2026).
// Format: negara id,en,ms:ibu kota id,en,ms (bagian yang kosong sama dengan id).
const D={
// mudah: tebak negara
easy:`Jepang,Japan,Jepun:Tokyo|Prancis,France,Perancis:Paris|Inggris Raya,United Kingdom,United Kingdom:London|Mesir,Egypt:Kairo,Cairo,Kaherah|Jerman,Germany:Berlin|Spanyol,Spain,Sepanyol:Madrid|Italia,Italy,Itali:Roma,Rome,Rom|Rusia,Russia:Moskwa,Moscow,Moscow|Cina,China,China:Beijing|Thailand:Bangkok|Kanada,Canada,Kanada:Ottawa|Australia:Canberra|Peru:Lima|Norwegia,Norway:Oslo|Kuba,Cuba:Havana|Irak,Iraq:Bagdad,Baghdad,Baghdad|Iran:Teheran,Tehran,Tehran|Kenya:Nairobi|Vietnam:Hanoi|Filipina,Philippines,Filipina:Manila|India:New Delhi|Turki,Turkey:Ankara|Yunani,Greece:Athena,Athens,Athens|Brasil,Brazil,Brazil:Brasilia|Chili,Chile,Chile:Santiago|Nepal:Kathmandu|Qatar:Doha|Portugal:Lisabon,Lisbon,Lisbon|Austria:Wina,Vienna,Vienna|Swedia,Sweden:Stockholm`,
// sedang: tebak ibu kota
medium:`Jepang,Japan,Jepun:Tokyo|Australia:Canberra|Kanada,Canada,Kanada:Ottawa|Mesir,Egypt:Kairo,Cairo,Kaherah|Thailand:Bangkok|Filipina,Philippines,Filipina:Manila|Prancis,France,Perancis:Paris|Inggris Raya,United Kingdom,United Kingdom:London|Jerman,Germany:Berlin|Italia,Italy,Itali:Roma,Rome,Rom|Spanyol,Spain,Sepanyol:Madrid|Rusia,Russia:Moskwa,Moscow,Moscow|Cina,China,China:Beijing|Korea Selatan,South Korea:Seoul|Vietnam:Hanoi|Turki,Turkey:Ankara|Peru:Lima|Norwegia,Norway:Oslo|Yunani,Greece:Athena,Athens,Athens|Irlandia,Ireland,Ireland:Dublin|Austria:Wina,Vienna,Vienna|Polandia,Poland:Warsawa,Warsaw,Warsaw|Swedia,Sweden:Stockholm|Finlandia,Finland:Helsinki|Kenya:Nairobi|Pakistan:Islamabad|Bangladesh:Dhaka|Kamboja,Cambodia,Kemboja:Phnom Penh|Argentina:Buenos Aires|Kolombia,Colombia:Bogota|Qatar:Doha|Kuba,Cuba:Havana|Arab Saudi,Saudi Arabia:Riyadh|Maroko,Morocco,Maghribi:Rabat|Hungaria,Hungary:Budapest|Ceko,Czech Republic,Republik Czech:Praha,Prague,Prague`,
// sulit
hard:`Islandia,Iceland:Reykjavik|Latvia:Riga|Estonia:Tallinn|Lituania,Lithuania,Lithuania:Vilnius|Slovenia:Ljubljana|Kroasia,Croatia:Zagreb|Bulgaria:Sofia|Albania:Tirana|Makedonia Utara,North Macedonia:Skopje|Armenia:Yerevan|Georgia:Tbilisi|Azerbaijan:Baku|Uzbekistan:Tashkent|Tajikistan:Dushanbe|Kirgizstan,Kyrgyzstan,Kyrgyzstan:Bishkek|Turkmenistan:Ashgabat|Bhutan:Thimphu|Laos:Vientiane|Oman:Muscat|Bahrain:Manama|Yordania,Jordan,Jordan:Amman|Nigeria:Abuja|Ghana:Accra|Senegal:Dakar|Mali:Bamako|Niger:Niamey|Angola:Luanda|Zambia:Lusaka|Zimbabwe:Harare|Namibia:Windhoek|Botswana:Gaborone|Malawi:Lilongwe|Uganda:Kampala|Rwanda:Kigali|Mozambik,Mozambique:Maputo|Ekuador,Ecuador:Quito|Uruguay:Montevideo|Suriname:Paramaribo|Fiji:Suva|Samoa:Apia`};
const Q={id:['Negara dengan ibu kota','Ibu kota'],en:['Country whose capital is','Capital of'],ms:['Negara yang beribu kota','Ibu negara']};
const I={id:0,en:1,ms:2},pick=(s,l)=>{const a=s.split(',');return a[I[l]]||a[0]};
module.exports=lang=>Object.entries(D).flatMap(([difficulty,list])=>list.split('|').map((row,i)=>{
  const[country,capital]=row.split(':').map(s=>pick(s,lang)),rev=difficulty==='easy';
  return{id:`cap_${lang}_${difficulty}_${i}`,answer:rev?country:capital,clue:`${Q[lang][rev?0:1]} ${rev?capital:country}`,difficulty}})
  // hanya jawaban satu kata, 3-10 huruf
  .filter(f=>/^\p{L}{3,10}$/u.test(f.answer)));
