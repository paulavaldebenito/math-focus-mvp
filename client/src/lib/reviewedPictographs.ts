import type { EmojiPictographPublic } from '../api/types.js';

export interface ReviewedPictograph extends EmojiPictographPublic {
  /** Value of one drawing, not the number of drawings in a row. */
  unitValue: number;
  keyLabel: Record<'es' | 'en', string>;
}
type Row = EmojiPictographPublic['rows'][number];
/** Whole and half pictures only; never silently truncate an unsupported count. */
export function pictographParts(count: number): Array<1 | 0.5> {
  if (!Number.isFinite(count) || count < 0 || count % 0.5 !== 0) return [];
  const parts: Array<1 | 0.5> = Array.from({ length: Math.floor(count) }, () => 1);
  if (count % 1 === 0.5) parts.push(0.5);
  return parts;
}
export const row = (emoji: string, count: number, es: string, en: string): Row => ({ emoji, count, label: { es, en } });
export const pictograph = (rows: Row[], unitValue: number, es: string, en: string): ReviewedPictograph => ({
  kind: 'pictograph', source: 'emoji_pictograph', rows, unitValue,
  keyLabel: { es, en },
  alt: {
    es: `${es}. ${rows.map(r => `${r.label?.es}: ${r.count} dibujos`).join('. ')}`,
    en: `${en}. ${rows.map(r => `${r.label?.en}: ${r.count} pictures`).join('. ')}`,
  },
});
// Exact bilingual paths are required by the caller. All quantities and keys
// were checked against both original SVGs; no parsing occurs in the app.
export const reviewedPictographs: Record<string, Record<string, ReviewedPictograph>> = {
  '1_basico': {
    cmulu2uhl01vy4crhyq0qd734: pictograph([row('🚗', 4, 'Autos', 'Cars'), row('🚌', 2, 'Buses', 'Buses')], 1, 'Cada dibujo vale 1 vehículo', 'Each picture stands for 1 vehicle'),
    cmulu2uhp01w34crhxc6xfo3g: pictograph([row('🚲', 3, 'Bicicletas', 'Bicycles'), row('🚚', 5, 'Camiones', 'Trucks')], 1, 'Cada dibujo vale 1 vehículo', 'Each picture stands for 1 vehicle'),
    cmulu2uhu01w84crhqqlz3qlv: pictograph([row('🚲', 5, 'Bicicletas', 'Bicycles'), row('🚗', 8, 'Autos', 'Cars'), row('🚂', 4, 'Trenes', 'Trains')], 1, 'Cada dibujo vale 1 vehículo', 'Each picture stands for 1 vehicle'),
    cmulu2uhx01wd4crh89pddw9h: pictograph([row('🚲', 5, 'Bicicletas', 'Bicycles'), row('🚗', 8, 'Autos', 'Cars'), row('🚂', 4, 'Trenes', 'Trains')], 1, 'Cada dibujo vale 1 vehículo', 'Each picture stands for 1 vehicle'),
    cmulu2ui001wi4crhg4wlvxst: pictograph([row('🚗', 7, 'Autos', 'Cars'), row('🚌', 4, 'Buses', 'Buses')], 1, 'Cada dibujo vale 1 vehículo', 'Each picture stands for 1 vehicle'),
    cmulu2ui901ws4crhutjsbdaa: pictograph([row('🚗', 4, 'Autos', 'Cars'), row('🚂', 7, 'Trenes', 'Trains'), row('🚢', 2, 'Barcos', 'Ships')], 1, 'Cada dibujo vale 1 voto', 'Each picture stands for 1 vote'),
    cmulu2ucm01qj4crh1pojjsdt: pictograph([row('🎸', 5, 'Guitarra', 'Guitar'), row('🥁', 7, 'Tambor', 'Drum'), row('🪈', 3, 'Flauta', 'Flute')], 1, 'Cada dibujo vale 1 niño', 'Each picture stands for 1 child'),
    cmulu2uc101pu4crh7to45knv: pictograph([row('🥁', 4, 'Tambores', 'Drums'), row('🎸', 2, 'Guitarras', 'Guitars')], 1, 'Cada dibujo vale 1 instrumento', 'Each picture stands for 1 instrument'),
    cmulu2uc501pz4crhe244911v: pictograph([row('🎻', 3, 'Violines', 'Violins'), row('🎺', 5, 'Trompetas', 'Trumpets')], 1, 'Cada dibujo vale 1 instrumento', 'Each picture stands for 1 instrument'),
    cmulu2uc901q44crh60udf6fj: pictograph([row('🎸', 5, 'Guitarras', 'Guitars'), row('🥁', 8, 'Tambores', 'Drums'), row('🎺', 4, 'Trompetas', 'Trumpets')], 1, 'Cada dibujo vale 1 instrumento', 'Each picture stands for 1 instrument'),
    cmulu2ucd01q94crhavmpynmi: pictograph([row('🎸', 5, 'Guitarras', 'Guitars'), row('🥁', 8, 'Tambores', 'Drums'), row('🎺', 4, 'Trompetas', 'Trumpets')], 1, 'Cada dibujo vale 1 instrumento', 'Each picture stands for 1 instrument'),
    cmulu2uch01qe4crhxsewhd2x: pictograph([row('🎸', 7, 'Guitarras', 'Guitars'), row('🎻', 4, 'Violines', 'Violins')], 1, 'Cada dibujo vale 1 instrumento', 'Each picture stands for 1 instrument'),
    cmulu2ucp01qo4crh9ycjhjmy: pictograph([row('🎸', 4, 'Guitarra', 'Guitar'), row('🥁', 7, 'Tambor', 'Drum'), row('🎺', 2, 'Trompeta', 'Trumpet')], 1, 'Cada dibujo vale 1 voto', 'Each picture stands for 1 vote'),
    cmulu2udr01rx4crhb4kg4bmn: pictograph([row('🚀', 4, 'Cohetes', 'Rockets'), row('🛰️', 2, 'Satélites', 'Satellites')], 1, 'Cada dibujo vale 1 aparato espacial', 'Each picture stands for 1 space device'),
    cmulu2udx01s24crhrlslgt7m: pictograph([row('🚀', 3, 'Cohetes', 'Rockets'), row('🛰️', 5, 'Satélites', 'Satellites')], 1, 'Cada dibujo vale 1 aparato espacial', 'Each picture stands for 1 space device'),
    cmulu2ue201s74crhzzf21qrx: pictograph([row('🚀', 5, 'Cohetes', 'Rockets'), row('🛰️', 8, 'Satélites', 'Satellites'), row('🔭', 4, 'Telescopios', 'Telescopes')], 1, 'Cada dibujo vale 1 aparato espacial', 'Each picture stands for 1 space device'),
    cmulu2ue501sc4crhed4gep4f: pictograph([row('🚀', 5, 'Cohetes', 'Rockets'), row('🛰️', 8, 'Satélites', 'Satellites'), row('🔭', 4, 'Telescopios', 'Telescopes')], 1, 'Cada dibujo vale 1 aparato espacial', 'Each picture stands for 1 space device'),
    cmulu2uea01sh4crh9q7mbr4l: pictograph([row('🚀', 7, 'Cohetes', 'Rockets'), row('🛰️', 4, 'Satélites', 'Satellites')], 1, 'Cada dibujo vale 1 aparato espacial', 'Each picture stands for 1 space device'),
    cmulu2uem01sw4crh4sym1j3y: pictograph([row('🦕', 3, 'Manada del río', 'River herd'), row('🦕', 5, 'Manada del bosque', 'Forest herd')], 1, 'Cada dibujo vale 1 dinosaurio', 'Each picture stands for 1 dinosaur'),
    cmulu2uep01t14crhs5hymopk: pictograph([row('🦕', 5, 'Manada del río', 'River herd'), row('🦕', 8, 'Manada del bosque', 'Forest herd'), row('🦕', 4, 'Manada del cerro', 'Hill herd')], 1, 'Cada dibujo vale 1 dinosaurio', 'Each picture stands for 1 dinosaur'),
    cmulu2uew01t64crh2mffz5m3: pictograph([row('🦕', 5, 'Manada del río', 'River herd'), row('🦕', 8, 'Manada del bosque', 'Forest herd'), row('🦕', 4, 'Manada del cerro', 'Hill herd')], 1, 'Cada dibujo vale 1 dinosaurio', 'Each picture stands for 1 dinosaur'),
    cmulu2ug701up4crhhdg948oe: pictograph([row('seagull', 5, 'Gaviotas', 'Seagulls'), row('🦆', 8, 'Patos', 'Ducks'), row('🦢', 4, 'Cisnes', 'Swans')], 1, 'Cada dibujo vale 1 ave', 'Each picture stands for 1 bird'),
    cmulu2ugb01uu4crh8s3dqiuu: pictograph([row('seagull', 5, 'Gaviotas', 'Seagulls'), row('🦆', 8, 'Patos', 'Ducks'), row('🦢', 4, 'Cisnes', 'Swans')], 1, 'Cada dibujo vale 1 ave', 'Each picture stands for 1 bird'),
    cmuli7i8z00866krh2uvrdib4: pictograph([row('🐱', 3, 'Gatos', 'Cats'), row('🐶', 5, 'Perros', 'Dogs')], 1, 'Cada dibujo vale 1 mascota', 'Each picture stands for 1 pet'),
    cmuli7i9f008l6krh03v2upd1: pictograph([row('🐱', 5, 'Gatos', 'Cats'), row('🐶', 8, 'Perros', 'Dogs'), row('🐹', 4, 'Hámsters', 'Hamsters')], 1, 'Cada dibujo vale 1 mascota', 'Each picture stands for 1 pet'),
    cmuli7i9j008q6krh3adi03em: pictograph([row('🐱', 5, 'Gatos', 'Cats'), row('🐶', 8, 'Perros', 'Dogs'), row('🐹', 4, 'Hámsters', 'Hamsters')], 1, 'Cada dibujo vale 1 mascota', 'Each picture stands for 1 pet'),
    cmulu2ubs01pk4crheb5byn32: pictograph([row('🦜', 4, 'Loros', 'Parrots'), row('🐟', 2, 'Peces', 'Fish')], 1, 'Cada dibujo vale 1 animal', 'Each picture stands for 1 animal'),
    cmuli7i9w00956krhb33aij41: pictograph([row('🐱', 5, 'Gatos', 'Cats'), row('🐶', 7, 'Perros', 'Dogs'), row('🐟', 3, 'Peces', 'Fish')], 1, 'Cada dibujo vale 1 niño', 'Each picture stands for 1 child'),
    cmulu2uf901tl4crhbkmacvja: pictograph([row('🍰', 4, 'Tortas', 'Cakes'), row('🧁', 2, 'Cupcakes', 'Cupcakes')], 1, 'Cada dibujo vale 1 pastel', 'Each picture stands for 1 treat'),
    cmulu2ufh01tv4crhjvs8lhi8: pictograph([row('🍪', 5, 'Galletas', 'Cookies'), row('🧁', 8, 'Cupcakes', 'Cupcakes'), row('🍩', 4, 'Donas', 'Donuts')], 1, 'Cada dibujo vale 1 postre', 'Each picture stands for 1 dessert'),
    cmulu2ufl01u04crhsytebb3e: pictograph([row('🍪', 5, 'Galletas', 'Cookies'), row('🧁', 8, 'Cupcakes', 'Cupcakes'), row('🍩', 4, 'Donas', 'Donuts')], 1, 'Cada dibujo vale 1 postre', 'Each picture stands for 1 dessert'),
    cmulu2ufz01uf4crhdwqdecxw: pictograph([row('🌻', 4, 'Girasoles', 'Sunflowers'), row('🌷', 2, 'Tulipanes', 'Tulips')], 1, 'Cada dibujo vale 1 flor', 'Each picture stands for 1 flower'),
    cmulu2ucu01qt4crhqp5gvhwb: pictograph([row('💎', 4, 'Gemas', 'Gems'), row('🪙', 2, 'Monedas', 'Coins')], 1, 'Cada dibujo vale 1 objeto del juego', 'Each picture stands for 1 game item'),
    cmulu2udb01rd4crh0qhin51l: pictograph([row('💎', 7, 'Gemas', 'Gems'), row('🪙', 4, 'Monedas', 'Coins')], 1, 'Cada dibujo vale 1 objeto', 'Each picture stands for 1 item'),
    cmuli7i96008b6krhnbvu0hdh: pictograph([row('🌹', 6, 'Rosas', 'Roses'), row('🌷', 3, 'Tulipanes', 'Tulips')], 1, 'Cada dibujo vale 1 flor', 'Each picture stands for 1 flower'),
    cmuli7i9a008g6krhjubt4k8o: pictograph([row('🍓', 2, 'Frutillas', 'Strawberries'), row('🍇', 6, 'Uvas', 'Grapes')], 1, 'Cada dibujo vale 1 fruta', 'Each picture stands for 1 fruit'),
    cmuli7i9t00906krhj83dovtx: pictograph([row('🍎', 7, 'Manzanas', 'Apples'), row('🍌', 4, 'Plátanos', 'Bananas')], 1, 'Cada dibujo vale 1 fruta', 'Each picture stands for 1 fruit'),
    cmulu2ufp01u54crh3gv0tbx1: pictograph([row('🍎', 7, 'Manzanas', 'Apples'), row('🍌', 4, 'Plátanos', 'Bananas')], 1, 'Cada dibujo vale 1 fruta', 'Each picture stands for 1 fruit'),
    cmulu2uej01sr4crhkw99m6nm: pictograph([row('🥚', 4, 'Nido azul', 'Blue nest'), row('🥚', 2, 'Nido verde', 'Green nest')], 1, 'Cada dibujo vale 1 huevo', 'Each picture stands for 1 egg'),
    cmulu2uf101tb4crhp7a5vgdq: pictograph([row('🥚', 7, 'Nido grande', 'Big nest'), row('🥚', 4, 'Nido chico', 'Small nest')], 1, 'Cada dibujo vale 1 huevo', 'Each picture stands for 1 egg'),
    cmulu2uaq01og4crhj9gk7969: pictograph([row('⚽', 4, 'Primer tiempo', 'First half'), row('⚽', 2, 'Segundo tiempo', 'Second half')], 1, 'Cada dibujo vale 1 gol', 'Each picture stands for 1 goal'),
    cmulu2uau01ol4crh04uw15pd: pictograph([row('⚽', 3, 'Equipo Rojo', 'Red team'), row('⚽', 5, 'Equipo Azul', 'Blue team')], 1, 'Cada dibujo vale 1 gol', 'Each picture stands for 1 goal'),
    cmulu2ub101oq4crhos0p83vf: pictograph([row('⚽', 5, 'Lunes', 'Monday'), row('⚽', 8, 'Miércoles', 'Wednesday'), row('⚽', 4, 'Viernes', 'Friday')], 1, 'Cada dibujo vale 1 gol', 'Each picture stands for 1 goal'),
    cmulu2ub501ov4crhu2b9khy7: pictograph([row('⚽', 5, 'Lunes', 'Monday'), row('⚽', 8, 'Miércoles', 'Wednesday'), row('⚽', 4, 'Viernes', 'Friday')], 1, 'Cada dibujo vale 1 gol', 'Each picture stands for 1 goal'),
    cmulu2uba01p04crhbf1k5r7b: pictograph([row('⚽', 7, 'Bolsa roja', 'Red bag'), row('⚽', 4, 'Bolsa azul', 'Blue bag')], 1, 'Cada dibujo vale 1 pelota', 'Each picture stands for 1 ball'),
  },
  '2_basico': {
    cmulu2vvs038d4crh146yvp3g: pictograph([row('🚌', 3, 'Viernes', 'Friday')], 5, 'Cada dibujo vale 5 buses', 'Each picture stands for 5 buses'),
    cmulu2vvz038i4crhwv4r4rd3: pictograph([row('🚗', 4, 'Sábado', 'Saturday')], 10, 'Cada dibujo vale 10 autos', 'Each picture stands for 10 cars'),
    cmulu2vwc038x4crh8uxlaqsk: pictograph([row('🚂', 5, 'Lunes', 'Monday'), row('🚂', 3, 'Martes', 'Tuesday')], 2, 'Cada dibujo vale 2 trenes', 'Each picture stands for 2 trains'),
    cmulu2vwg03924crhzsiasj0c: pictograph([row('🚚', 4, 'Lunes', 'Monday'), row('🚚', 6, 'Martes', 'Tuesday')], 5, 'Cada dibujo vale 5 camiones', 'Each picture stands for 5 trucks'),
    cmuli7im500jg6krhapb1ul47: pictograph([row('🚲', 4, 'Lunes', 'Monday'), row('🚲', 6, 'Martes', 'Tuesday')], 5, 'Cada dibujo vale 5 bicicletas', 'Each picture stands for 5 bicycles'),
    cmulu2vnw02zw4crhx9plmz5i: pictograph([row('🥁', 5, 'Camila', 'Camila')], 1, 'Cada dibujo vale 1 tambor', 'Each picture stands for 1 drum'),
    cmulu2vo503064crhlhyk36hx: pictograph([row('🎵', 4, 'Flauta', 'Flute')], 2, 'Cada nota vale 2 niños', 'Each note stands for 2 children'),
    cmulu2vos030v4crh9hu4xnkh: pictograph([row('🎵', 5, 'Lunes', 'Monday'), row('🎵', 3, 'Martes', 'Tuesday')], 2, 'Cada nota vale 2 canciones', 'Each note stands for 2 songs'),
    cmulu2vpi031p4crhezxmjgai: pictograph([row('🚀', 5, 'Camila', 'Camila')], 1, 'Cada dibujo vale 1 cohete', 'Each picture stands for 1 rocket'),
    cmulu2vpv03244crha99mwpsr: pictograph([row('🚀', 3, 'Viernes', 'Friday')], 5, 'Cada dibujo vale 5 cohetes de juguete', 'Each picture stands for 5 toy rockets'),
    cmulu2vq7032j4crhxl4okusi: pictograph([row('🚀', 5, 'Lunes', 'Monday'), row('🚀', 3, 'Martes', 'Tuesday')], 2, 'Cada dibujo vale 2 cohetes', 'Each picture stands for 2 rockets'),
    cmulu2vrb033s4crhx46jhiz2: pictograph([row('🍃', 5, 'Lunes', 'Monday'), row('🍃', 3, 'Martes', 'Tuesday')], 2, 'Cada dibujo vale 2 hojas', 'Each picture stands for 2 leaves'),
    cmulu2vt7035v4crhaqrabni4: pictograph([row('🍃', 4, 'Van a la playa', 'Go to the beach')], 2, 'Cada dibujo vale 2 niños', 'Each picture stands for 2 children'),
    cmulu2vnn02zm4crha8pu55h3: pictograph([row('🥕', 5, 'Lunes', 'Monday'), row('🥕', 3, 'Martes', 'Tuesday')], 2, 'Cada dibujo vale 2 zanahorias', 'Each picture stands for 2 carrots'),
    cmulu2vn902z74crh4nsee2d4: pictograph([row('🐟', 5, 'Camila', 'Camila')], 1, 'Cada dibujo vale 1 pez', 'Each picture stands for 1 fish'),
    cmulu2vnr02zr4crh9w4n3alk: pictograph([row('🐟', 4, 'Lunes', 'Monday'), row('🐟', 6, 'Martes', 'Tuesday')], 5, 'Cada dibujo vale 5 peces', 'Each picture stands for 5 fish'),
    cmulu2vm202y84crh7klr2f0d: pictograph([row('⚽', 4, 'Sábado', 'Saturday')], 2, 'Cada dibujo vale 2 goles', 'Each picture stands for 2 goals'),
    cmulu2vmx02ys4crhflms5sd5: pictograph([row('⚽', 5, 'Sábado', 'Saturday'), row('⚽', 3, 'Domingo', 'Sunday')], 2, 'Cada dibujo vale 2 goles', 'Each picture stands for 2 goals'),
    cmuli7ilb00im6krhtin5nzdf: pictograph([row('⭐', 4, 'Llegan en bus', 'Arrive by bus')], 2, 'Cada dibujo vale 2 niños', 'Each picture stands for 2 children'),
    cmuli7ilf00ir6krh85dkdxh3: pictograph([row('🍦', 3, 'Viernes', 'Friday')], 5, 'Cada dibujo vale 5 helados', 'Each picture stands for 5 ice creams'),
    cmulu2vma02yd4crhrinmpjr4: pictograph([row('👕', 3, 'Viernes', 'Friday')], 5, 'Cada dibujo vale 5 camisetas', 'Each picture stands for 5 jerseys'),
    cmulu2vpa031f4crhgrm88hft: pictograph([row('⭐', 4, 'Jugador', 'Player')], 10, 'Cada dibujo vale 10 puntos', 'Each picture stands for 10 points'),
    cmulu2vps031z4crhhlkfmree: pictograph([row('⭐', 4, 'Quieren ser astronautas', 'Want to be astronauts')], 2, 'Cada dibujo vale 2 niños', 'Each picture stands for 2 children'),
    cmulu2vqv03384crhjwze6oub: pictograph([row('⭐', 4, 'Llegan en bus al museo', 'Arrive at the museum by bus')], 2, 'Cada dibujo vale 2 niños', 'Each picture stands for 2 children'),
    cmulu2vu2036u4crhn169h0xc: pictograph([row('⭐', 4, 'Taller de natación', 'Swimming class')], 2, 'Cada dibujo vale 2 niños', 'Each picture stands for 2 children'),
    cmulu2vvn03884crhon8zfxix: pictograph([row('⭐', 4, 'Llegan en bicicleta', 'Arrive by bicycle')], 2, 'Cada dibujo vale 2 niños', 'Each picture stands for 2 children'),
    cmuli7ikr00i26krhmj1bo2jh: pictograph([row('⚽', 5, 'Camila', 'Camila')], 1, 'Cada dibujo vale 1 pelota', 'Each picture stands for 1 ball'),
    cmuli7ill00iw6krhgqyb546a: pictograph([row('⚽', 4, 'Equipo', 'Team')], 10, 'Cada dibujo vale 10 goles', 'Each picture stands for 10 goals'),
    cmulu2vn102yx4crh5l5npj3z: pictograph([row('⚽', 4, 'Lunes', 'Monday'), row('⚽', 6, 'Martes', 'Tuesday')], 5, 'Cada dibujo vale 5 pelotas', 'Each picture stands for 5 balls'),
    cmulu2vsg03514crh0wv743ks: pictograph([row('🥚', 5, 'Lunes', 'Monday'), row('🥚', 3, 'Martes', 'Tuesday')], 2, 'Cada dibujo vale 2 huevos', 'Each picture stands for 2 eggs'),
    cmuli7ilz00jb6krhwx3bu2do: pictograph([row('🍎', 5, 'Lunes', 'Monday'), row('🍎', 3, 'Martes', 'Tuesday')], 2, 'Cada dibujo vale 2 manzanas', 'Each picture stands for 2 apples'),
    cmulu2vnd02zc4crhz2bcvks1: pictograph([row('🥚', 3, 'Viernes', 'Friday')], 5, 'Cada dibujo vale 5 huevos', 'Each picture stands for 5 eggs'),
    cmulu2vqn032y4crhvij0cbel: pictograph([row('🥚', 5, 'Camila', 'Camila')], 1, 'Cada dibujo vale 1 huevo', 'Each picture stands for 1 egg'),
    cmulu2vqz033d4crh9hoir03j: pictograph([row('🥚', 4, 'Criadero', 'Nursery')], 10, 'Cada dibujo vale 10 huevos', 'Each picture stands for 10 eggs'),
    cmulu2vrq03474crhiycabkdp: pictograph([row('🍪', 5, 'Camila', 'Camila')], 1, 'Cada dibujo vale 1 galleta', 'Each picture stands for 1 cookie'),
    cmulu2vry034h4crh3klyioq1: pictograph([row('🧁', 3, 'Viernes', 'Friday')], 5, 'Cada dibujo vale 5 cupcakes', 'Each picture stands for 5 cupcakes'),
    cmulu2vs3034m4crh3pj4mwrg: pictograph([row('🍪', 4, 'Curso', 'Class')], 10, 'Cada dibujo vale 10 galletas', 'Each picture stands for 10 cookies'),
  },
  '3_basico': {
    cmulu2x7g04ih4crhudywdden: pictograph([row('🥁', 3, 'Grupo A', 'Group A'), row('🥁', 5, 'Grupo B', 'Group B')], 5, 'Cada tambor vale 5 niños', 'Each drum stands for 5 children'),
    cmulu2x9q04l44crhajk821xk: pictograph([row('🦴', 2, 'Lunes', 'Monday'), row('🦴', 4, 'Martes', 'Tuesday'), row('🦴', 3, 'Miércoles', 'Wednesday')], 3, 'Cada dibujo vale 3 huesos', 'Each picture stands for 3 bones'),
    cmulu2x6h04hd4crh2dlgr34p: pictograph([row('🐟', 4, 'Lunes', 'Monday')], 2, 'Cada dibujo vale 2 peces', 'Each picture stands for 2 fish'),
    cmulu2x5i04g94crhj45mahi1: pictograph([row('⚽', 4, 'Lunes', 'Monday')], 2, 'Cada dibujo vale 2 goles', 'Each picture stands for 2 goals'),
    cmulu2x6904h34crhyj2okwwk: pictograph([row('⚽', 2, 'Lunes', 'Monday'), row('⚽', 4, 'Martes', 'Tuesday'), row('⚽', 3, 'Miércoles', 'Wednesday')], 3, 'Cada dibujo vale 3 goles', 'Each picture stands for 3 goals'),
    cmulu2xac04lt4crhaxwuwifi: pictograph([row('tray', 3, 'Mesa A', 'Table A'), row('tray', 5, 'Mesa B', 'Table B')], 5, 'Cada bandeja vale 5 galletas', 'Each tray stands for 5 cookies'),
    cmulu2x6p04hn4crhwl6s7pnl: pictograph([row('🥚', 2, 'Lunes', 'Monday'), row('🥚', 4, 'Martes', 'Tuesday'), row('🥚', 3, 'Miércoles', 'Wednesday')], 3, 'Cada dibujo vale 3 huevos', 'Each picture stands for 3 eggs'),
    cmulu2x9504kf4crhh0sz9xg3: pictograph([row('🥚', 4, 'Lunes', 'Monday')], 2, 'Cada dibujo vale 2 huevos', 'Each picture stands for 2 eggs'),
    cmulu2x9t04l94crhqhv6m5ld: pictograph([row('🧁', 4, 'Lunes', 'Monday')], 2, 'Cada dibujo vale 2 cupcakes', 'Each picture stands for 2 cupcakes'),
    cmulu2xaf04ly4crh1zv13d0t: pictograph([row('🍪', 2, 'Lunes', 'Monday'), row('🍪', 4, 'Martes', 'Tuesday'), row('🍪', 3, 'Miércoles', 'Wednesday')], 3, 'Cada dibujo vale 3 galletas', 'Each picture stands for 3 cookies'),
    cmulu2xcp04nw4crhcvcx6taa: pictograph([row('⚽', 2, 'Lunes', 'Monday'), row('⚽', 4, 'Martes', 'Tuesday'), row('⚽', 3, 'Miércoles', 'Wednesday')], 3, 'Cada dibujo vale 3 pelotas', 'Each picture stands for 3 balls'),
  },
  '4_basico': {
    cmulu2y9l05jp4crhlyihe8v4: pictograph([row('⚽', 4, 'Equipo Rojo', 'Red team')], 5, 'Cada dibujo vale 5 goles', 'Each picture stands for 5 goals'),
    cmulu2yc605mh4crh7ra5qcpu: pictograph([row('🪙', 3, 'Lunes', 'Monday'), row('🪙', 5, 'Martes', 'Tuesday')], 6, 'Cada dibujo vale 6 monedas', 'Each picture stands for 6 coins'),
    cmuli7j8f016u6krhrhikngjt: pictograph([row('🍦', 3, 'Lunes', 'Monday'), row('🍦', 5, 'Martes', 'Tuesday')], 6, 'Cada dibujo vale 6 helados', 'Each picture stands for 6 ice creams'),
    cmulu2yav05l34crhem5tzjhf: pictograph([row('🥚', 2.5, 'Martes', 'Tuesday')], 10, 'Cada dibujo vale 10 huevos; medio dibujo vale 5 huevos', 'Each picture stands for 10 eggs; half a picture stands for 5 eggs'),
    cmulu2yb305ld4crhbpxc07ec: pictograph([row('🥚', 3, 'Lunes', 'Monday'), row('🥚', 5, 'Martes', 'Tuesday')], 6, 'Cada dibujo vale 6 huevos', 'Each picture stands for 6 eggs'),
    cmulu2ydv05oa4crhhhzltjbg: pictograph([row('🥚', 2.5, 'Martes', 'Tuesday')], 10, 'Cada dibujo vale 10 huevos; medio dibujo vale 5 huevos', 'Each picture stands for 10 eggs; half a picture stands for 5 eggs'),
    cmulu2yen05p44crhbupcuacv: pictograph([row('🍪', 2.5, 'Martes', 'Tuesday')], 10, 'Cada dibujo vale 10 galletas; medio dibujo vale 5 galletas', 'Each picture stands for 10 cookies; half a picture stands for 5 cookies'),
    cmulu2yeu05pe4crhr8wv863i: pictograph([row('🧁', 3, 'Lunes', 'Monday'), row('🧁', 5, 'Martes', 'Tuesday')], 6, 'Cada dibujo vale 6 cupcakes', 'Each picture stands for 6 cupcakes'),
  },
};