'use strict';
// Soal mudah sehari-hari untuk English dan Melayu: jawaban en:petunjuk en:jawaban ms:petunjuk ms
const R=`CAT:It says meow:KUCING:Haiwan yang mengiau
DOG:It barks:ANJING:Haiwan yang menyalak
COW:It gives us milk:LEMBU:Haiwan yang memberi kita susu
DUCK:It swims and says quack:ITIK:Unggas yang berenang dan berbunyi kwek
FISH:It lives and swims in water:IKAN:Hidup dan berenang di dalam air
BEE:It makes honey:LEBAH:Serangga penghasil madu
ANT:Tiny insect that loves sugar:SEMUT:Serangga kecil yang suka gula
RABBIT:Hops and has long ears:ARNAB:Bertelinga panjang dan suka melompat
ELEPHANT:Big animal with a trunk:GAJAH:Haiwan besar berbelalai
TIGER:Big striped cat:HARIMAU:Kucing besar berbelang
MONKEY:Climbs trees and loves bananas:MONYET:Suka memanjat dan makan pisang
FROG:Green jumper that croaks:KATAK:Haiwan yang melompat di kolam
BIRD:It has wings and feathers:BURUNG:Haiwan bersayap dan berbulu pelepah
BANANA:Long yellow fruit:PISANG:Buah panjang berwarna kuning
APPLE:Round red or green fruit:EPAL:Buah bulat merah atau hijau
ORANGE:Fruit with the same name as a colour:OREN:Buah yang namanya juga nama warna
MANGO:Sweet tropical fruit with a big seed:MANGGA:Buah manis berbiji besar
RICE:White grain we cook and eat:NASI:Makanan ruji yang dimasak daripada beras
BREAD:We make toast from it:ROTI:Disapu jem ketika sarapan
MILK:White drink:SUSU:Minuman berwarna putih
EGG:A hen lays it:TELUR:Dikeluarkan oleh ayam
SUN:It shines in the daytime:MATAHARI:Bersinar pada waktu siang
MOON:You see it at night:BULAN:Kelihatan pada waktu malam
RAIN:Water falling from clouds:HUJAN:Air yang turun dari awan
BOOK:You read it:BUKU:Benda yang kita baca
CHAIR:You sit on it:KERUSI:Tempat untuk duduk
TABLE:Furniture for eating or writing on:MEJA:Perabot untuk makan atau menulis
DOOR:You open it to enter a room:PINTU:Dibuka untuk masuk ke bilik
BED:You sleep on it:KATIL:Tempat untuk tidur
SPOON:You eat soup with it:SUDU:Digunakan untuk makan sup
PENCIL:You write with it and sharpen it:PENSEL:Alat tulis yang perlu diasah
SHOE:You wear it on your foot:KASUT:Dipakai di kaki
HAT:You wear it on your head:TOPI:Dipakai di kepala
CAR:It has four wheels and an engine:KERETA:Kenderaan beroda empat
BICYCLE:Two wheels and pedals:BASIKAL:Beroda dua dan dikayuh
TEACHER:Teaches at school:GURU:Mengajar di sekolah
DOCTOR:Helps you when you are sick:DOKTOR:Merawat orang sakit
EYE:You see with it:MATA:Digunakan untuk melihat
NOSE:You smell with it:HIDUNG:Digunakan untuk menghidu
HAND:It has five fingers:TANGAN:Mempunyai lima jari`;
module.exports=lang=>lang==='id'?[]:R.split('\n').map((r,i)=>{const p=r.split(':'),o=lang==='en'?0:2;
  return{id:`easy_${lang}_${i}`,answer:p[o],clue:p[o+1],difficulty:'easy'}});
