"use strict";

// Each character is one pixel. A period leaves the canvas transparent.
const PIXEL_SPRITES = {
  "shop-coin": {
    palette: { K: "#734522", H: "#fff5b0", Y: "#ffdb6d", G: "#e6a63f", D: "#bb7428" },
    rows: [
      "............", "....KKKK....", "..KKHHYGKK..", "..KHHYGGDK..",
      ".KHHYHYGDDK.", ".KHYYHYGDDK.", ".KYYGHGGDDK.", ".KYYGHGGDDK.",
      "..KYGGGDDK..", "..KKDDDDKK..", "....KKKK....", "............"
    ]
  },
  "reel-idle": {
    palette: { K: "#82532d", G: "#d5943e", Y: "#efbd62", H: "#ffe4a8" },
    rows: [
      "............", ".....KK.....", "....KHHK....", "...KHHYYK...",
      "..KHHYYYGK..", ".KHHYYYYGGK.", ".KYYYYYGGGK.", "..KYYYGGGK..",
      "...KGGGGK...", "....KGGK....", ".....KK.....", "............"
    ]
  },
  "reel-boot": {
    palette: { K: "#43261d", H: "#f2b474", L: "#bc713f", D: "#8b482e", C: "#e1c295" },
    rows: [
      "............", "..KKKKKK....", "..KHHLLK....", "..KLLCDK....",
      "..KLLCDK....", "..KLLDDKK...", "..KLLLLLLKK.", "..KLLLLHHLK.",
      "..KDDDDLLLK.", "..KKKKKKKKK.", "...K.K.K.K..", "............"
    ]
  },
  "reel-broken": {
    palette: { K: "#402f35", H: "#d2a9a0", L: "#856269", D: "#644951", R: "#e8786b", C: "#edc19e" },
    rows: [
      "............", "..KKKKKK....", "..KHHLLK....", "..KLLCDK....",
      "..KLLCDK....", "..KLLDDKK...", "..KLLLRLRKK.", "..KLHRRRLHK.",
      "..KDDDDRRDK.", "..KKKKKRRKK.", "...K.K...K..", "............"
    ]
  },
  "reel-cheese": {
    palette: { K: "#854c28", H: "#fff1a2", Y: "#ffd66a", G: "#f0ad46", D: "#bf762e" },
    rows: [
      "............", "......KK....", ".....KHHK...", "...KKHHYYK..",
      "..KHHHYYYYK.", ".KHHHYYYGGK.", ".KYYYKKGGGK.", ".KYYYYYGGDK.",
      ".KYDYYGGDDK.", ".KYYYGGDDDK.", "..KKKKKKKK..", "............"
    ]
  },
  "reel-bell": {
    palette: { K: "#66412a", H: "#fff0b2", Y: "#ebbf5f", G: "#c38c33", D: "#935822" },
    rows: [
      "............", ".....KK.....", "....KYHK....", "...KHHYYK...",
      "...KHYYGK...", "...KHYYGK...", "...KYYGGK...", "..KHYYGGDK..",
      ".KHHHYYGGDK.", ".KKKKKKKKKK.", "....KYGK....", ".....KK....."
    ]
  },
  "reel-ticket": {
    palette: { K: "#365b4c", W: "#f5e7ab", H: "#cbe1b5", L: "#91b891", D: "#5e8471" },
    rows: [
      "............", "............", "..KKKKKKKK..", ".KHHHHHHHLK.",
      ".KHWWDWWDLK.", "..KWWDDWDLK.", "..KWDDWWDLK.", ".KHWWWWWDLK.",
      ".KLLLLLLLLK.", "..KKKKKKKK..", "............", "............"
    ]
  },
  "reel-chest": {
    palette: { K: "#503021", H: "#ffe9a5", Y: "#e5af54", W: "#ae693b", D: "#74402f" },
    rows: [
      "............", "............", "..KKKKKKKK..", ".KHYYYYYYHK.",
      ".KYWDDDDWYK.", ".KYWWWWWWYK.", ".KKKKHHKKKK.", ".KYWYHHYWYK.",
      ".KYWWYYWWYK.", ".KYWDDDDWYK.", ".KKKKKKKKKK.", "............"
    ]
  },
  worker: {
    palette: { K: "#46372e", W: "#fff7e7", S: "#e4c9b3", H: "#fffdf5", P: "#e99196", A: "#f5b6ad", G: "#6cac80", L: "#a4d6a0", D: "#438370", C: "#526956", Y: "#f5ca6c", N: "#87554b" },
    rows: [
      "................................", "........KKKK....................",
      ".......KWWWWK......KKKK.........", ".......KWWWWKK....KKWWWK........",
      "......KWWWPWWK....KWWWWKK.......", "......KWWPPPWK...KWWWPWWK.......",
      "......KWWPPPWK...KWPPPPWK.......", "......KWWPPPWK...KWPPPPWK.......",
      "......KWWPPPPWK..KWPPPWWK.......", "......KKWPPPKKKKKKKKPPWKK.......",
      ".......KWKKKGGGGGGGGKKKK........", ".......KKGGLLLLLLLLLGGGKK.......",
      ".......KGLLGGDDDGGGGLLLGGGK.....", "......KGGGGDDKKKKKKKKKKKGGGK....",
      "......KGGDDKKWWWWWWWWWWWKGGGK...", "......KGDGKWWWWWWWWWWWWWWKGK....",
      "......KKKKWHKWWWWWWWWHKWWKKK....", "......KSWWWKKWWWWWWWWKKWWWK.....",
      "......KSSWWKKWWWWWWWWKKWWWK.....", "......KSSAAPWWWWNNWWWWAAPWK.....",
      "......KKSPPPWWWWWNWWWWPPPK......", ".....KWKKSSWWWWWWWWWWWWSWK......",
      "....KWWWKKSSSSSSSSSSSSSSKWK.....", "....KWWWKGKSSSSSSSSSSSKKWWWK....",
      "....KWWWKDGKKKKKKKKKKKKWWWWK....", "....KKWWKDDDYYDDDDDYYDKKWSWK....",
      ".....KWWWKDDCDDDDDDDCDDKWSK.....", "......KKKKKDDDDDDDDDDDKKKKK.....",
      "......KWWWWKKKKKKKKKKKWWWWK.....", "......KWSSSSSKK...KKSSSSSWK.....",
      ".......KKKKKKK.....KKKKKKK......", "................................"
    ],
    stride: { start: 28, rows: [
      "......KKSSSKKKKKKKKKKKWWWWKK....", "........KKKKKKK.....KKKKKKK.....",
      "................................"
    ] }
  },
  scout: {
    palette: { K: "#443044", V: "#7d567e", D: "#67466d", B: "#ad82a9", H: "#c29bb9", P: "#ed9eae", L: "#ffd0c9", W: "#fff6e7", I: "#dfc8c0", A: "#f6c36a", R: "#b94d60", S: "#863c5c" },
    rows: [
      "................................", "................................",
      "................................", ".....KKKKK.............KKKKK....",
      "....KKBBBBK...........KBBBBBK...", "....KBPPPPBKK.......KKBBPPPPKK..",
      "...KBBLLLPPBK.......KBPPLLLPBK..", "...KBPPPPLPBK......KKBPLPPPPBK..",
      "...KBPPPPPPPKK.....KBPPPPPPBBK..", "...KBPPPPPPPBKKKKKKKBPPPPPPBK...",
      "....KBBPPPBBBBBBBBBBBBBBPBBBK...", "....KBBBBBBBBBHHHHHBBBBBBBBK....",
      ".....KBBBBBHHHHHHHHHHBBBBBBK....", ".....KBBBVVVVBBBBBBBHVVVVBBK....",
      "....KBBBVVKKKBBBBBBBKKKVVVBK....", "....KBVVVVKAAVBBBBBVAAKVVVVBK...",
      "....KBVVVVKKWVBBBBBWKKKVVVVBK...", "....DDBVVVBWWWKKKKKWWWVVVVDDD...",
      "....KBDDDWWWWWWKKKKWWWWDDDBK....", ".....KDDDBWWWWWWKWWWWWWDDDK.....",
      "....DDKBBBIIWWWWWWWWIIWBKBDDDK..", "......KKKBBBIIIWWWWIKKKRK...KKP.",
      ".......KKRKKKKKKKKKKRRRRKK..KPKK", "......KVKRRRRRRRRRRRRRKBVK..KPK.",
      "......KVKRSSSKKKKKKKKKBBV...KPK.", ".......KBBKIIIIIIIIVVVBBK...KP..",
      ".......KDDDDIIIIIIIIDDDDKKPPPK..", "......KKKKDDDDDDDDDDDDKKKKKKK...",
      "......KBBBKKKKKKKKKKKKBBBK......", "......KBBBBBKKK...KKBBBBBK......",
      ".......KKKKKK......KKKKKK.......", "................................"
    ],
    stride: { start: 27, rows: [
      ".......KBKDDDDDDDDDDDDKHKPKKK...", "......KKBBKKKKKKKKKKKKKKK.......",
      "........KKKKKKK.................", "................................"
    ] }
  },
  plain: {
    palette: { K: "#623e2e", T: "#ffc483", H: "#ffe0ae", L: "#efac69", F: "#f5b671", C: "#d28550", D: "#ae6039", W: "#fff0c2", Y: "#efc586", P: "#e28c83", N: "#5d3e32", S: "#9d5737", A: "#e6be88" },
    rows: [
      "................................", "................................",
      "................................", "................................",
      "................................", "................................",
      "................................", "....KKKKKKKKKKKKKKKKKKKKKKKK....",
      "..KKTHHHHHHHHYWWWWYHHHHHHHHTKK..", "..KKTTTTTTTTTYHHHHYTTTTTTTTTKK..",
      "..KKTTTTTTTTTYWWWWYTTTTTTTTTKK..", "..KLLLLLLLLLLYWWWWYLLLLLLLLLLK..",
      "..KFFFFFFFFFFYWWWWYFFFFFFFFFFK..", "..KHFFFFFFFFFYWWWWYFFFFFFFFFCK..",
      "..KHFFLLLLFFFYYYYYYFFFFFFFFFCK..", "..KHFFFFFFFFFFFFFFFFFFFFFFFFCK..",
      "..KHFFFFFFFFFFFFFFFFFFFFFFFFCK..", "..KHFFFFWNFFFFFFFFFFFFWNFFFFCK..",
      "..KHFFFFNNFFFFFFFFFFFFNNFFFFCK..", "..KHFFFFNNFFFNNNNNNFFFNNFFFFCK..",
      "..KHFFPPPFFFFNNPPNNFFFLPPPFFCK..", "..KHFFFFFFFFFFNNNNFFFFFFFFFFCK..",
      "..KHFFFFFFFFFFFFFFFFAHHHHAFFCK..", "..KHFFFFFFFFFFFFFFFFAASSSAFFCK..",
      "..KFFLLLLLLFFFFFFFFFAAAAAAFFCK..", "..KFCCCCCCCCCCCCCCCCCCCCCCCCCK..",
      "..KKCCCCCCCCCCCCCCCCCCCCCCCCKK..", "..KKKDDDDDDDDDDDDDDDDDDDDDDKKK..",
      "....KKKKKKKKKKKKKKKKKKKKKKKK....", "................................",
      "................................", "................................"
    ]
  },
  spring: {
    palette: { K: "#54405f", T: "#e5bbef", H: "#f4d6ff", L: "#d39be1", F: "#c792d5", C: "#aa75bb", D: "#86599f", W: "#fff1d8", Y: "#efd4a3", P: "#ed8cae", N: "#603d62", S: "#785589", A: "#dbc5df", R: "#787085", U: "#eddfeb", M: "#a79aad" },
    rows: [
      "................................", "................................",
      "................................", "................................",
      "....KKKKKKKKKKKKKKKKKKKKKKKK....", "..KKTHHHHHHHHYWWWWYHHHHHHHHTKK..",
      "..KKTTTTTTTTTYHHHHYTTTTTTTTTKK..", "..KKTTTTTTTTTYWWWWYTTTTTTTTTKK..",
      "..KLLLLLLLLLLYWWWWYLLLLLLLLLLK..", "..KFFFFFFFFFFYWWWWYFFFFFFFFFFK..",
      "..KHFFFFFFFFFYWWWWYFFFFFFFFFCK..", "..KHFFLLLLFFFYYYYYYFFFFFFFFFCK..",
      "..KHFFFFFFFFFFFFFFFFFFFFFFFFCK..", "..KHFFFFFFFFFFFFFFFFFFFFFFFFCK..",
      "..KHFFFFWNFFFFFFFFFFFFWNFFFFCK..", "..KHFFFFNNFFFFFFFFFFFFNNFFFFCK..",
      "..KHFFFFNNFFFNNNNNNFFFNNFFFFCK..", "..KHFFPPPFFFFNNPPNNFFFLPPPFFCK..",
      "..KHFFFFFFFFFFNNNNFFFFFFFFFFCK..", "..KHFFFFFFFFFFFFFFFFAHHHHAFFCK..",
      "..KHFFFFFFFFFFFFFFFFAASSSAFFCK..", "..KFFLLLLLLFFFFFFFFFAAAAAAFFCK..",
      "..KFCCCCCCCCCCCCCCCCCCCCCCCCCK..", "..KKCCCCCCCCCCCCCCCCCCCCCCCCKK..",
      "..KKKDDDDDDDDDDDDDDDDDDDDDDKKK..", "....KKKKKKKKKKKKKKKKKKKKKKKK....",
      "..........KMMMMMMMMMMMK.........", ".........KRRRRRRRRRRRRKK........",
      "........KRUUUUUUUUUUUURRK.......", "........KRRRRRRRRRRRRRRRK.......",
      "........KKKKKKKKKKKKKKKKK.......", "................................"
    ]
  },
  twin: {
    palette: { K: "#3b5066", T: "#9fcedf", H: "#d1eef1", L: "#79aec7", F: "#8ec9db", C: "#619ab9", D: "#4e789c", W: "#fff0be", Y: "#d7bb8d", P: "#ee91a5", N: "#3b4e64", S: "#5189a5", A: "#b6e2e2" },
    rows: [
      "................................", "................................",
      "................................", "................................",
      "................................", "................................",
      "................................", "....KKKKKKKKKKKKKKKKKKKKKKKK....",
      "..KKTHHHHHHHHYWWWWYHHHHHHHHTKK..", "..KKTTTTTTTTTYHHHHYTTTTTTTTTKK..",
      "..KKTTTTTTTTTYWWWWYTTTTTTTTTKK..", "..KLLLLLLLLLLYWWWWYLLLLLLLLLLK..",
      "..KFFFFFFFFFFYWWWWYFFFFFFFFFFK..", "..KHFFFFFFFFFYWWWWYFFFFFFFFFCK..",
      "..KHFFFFFFFFFYYYYYYFFFFFFFFFCK..", "..KHTAAFFFFFFFFFFFFFFFFFFAATCK..",
      "..KHTAAFFFFFFFFFFFFFFFFFFAATCK..", "..KHTTTFWNFFFFFFFFFFFFWNFTTTCK..",
      "..KHTTTFNNFFFFFFFFFFFFNNFTTTCK..", "..KHTTTFNNFFFNNNNNNFFFNNFTTTCK..",
      "..KHTTPPPFFFFNNPPNNFFFFPPPTTCK..", "..KHTTTFFFFFFFNNNNFFFFFFFTTTCK..",
      "..KHTTTFFFFFFFFFFFFFAHHHHATTCK..", "..KHFFFFFFFFFFFFFFFFAASSSAFFCK..",
      "..KFFLLLLLLFFFFFFFFFAAAAAAFFCK..", "..KFCCCCCCCCCCCCCCCCCCCCCCCCCK..",
      "..KKCCCCCCCCCCCCCCCCCCCCCCCCKK..", "..KKKDDDDDDDDDDDDDDDDDDDDDDKKK..",
      "....KKKKKKKKKKKKKKKKKKKKKKKK....", "................................",
      "................................", "................................"
    ]
  }
};

function drawPixelSprite(canvas, name, stride = false) {
  const sprite = PIXEL_SPRITES[name];
  const size = sprite.rows.length;
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  sprite.rows.forEach(function (row, y) {
    const poseRow = stride ? sprite.stride?.rows[y - sprite.stride.start] : undefined;
    Array.from(poseRow ?? row).forEach(function (pixel, x) {
      if (pixel === ".") return;
      context.fillStyle = sprite.palette[pixel];
      context.fillRect(x, y, 1, 1);
    });
  });
}

const PIXEL_DIGITS = [
  [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
  ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  ["#####", "#....", "#....", "####.", "....#", "....#", "####."],
  [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
  ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."]
];

function drawPixelNumber(canvas, value) {
  const digits = Array.from(String(value), digit => PIXEL_DIGITS[digit]);
  canvas.width = digits.length * 6 - 1;
  canvas.height = 7;
  const context = canvas.getContext("2d");
  context.fillStyle = "#643b22";
  digits.forEach(function (digit, index) {
    digit.forEach(function (row, y) {
      Array.from(row).forEach(function (pixel, x) {
        if (pixel === "#") context.fillRect(index * 6 + x, y, 1, 1);
      });
    });
  });
}
