import makeWASocket from './Socket/index.js';

export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';

// ===== DESA OFFICIAL BANNER =====

const color = '\x1b[38;5;141m';
const pink = '\x1b[1;35m';
const gray = '\x1b[90m';
const reset = '\x1b[0m';

const logo = `
█▀▄ █▀▀ █▀ ▄▀█
█▄▀ ██▄ ▄█ █▀█
█▀█ █▀ █▀ █ █▀ ▄▀█ █░
█▄█ █▀ █▀ █ █▄ █▀█ █▄
`;

const title = `
       BAILEYS
`;

const modified = `
     MODIFIED BY DESA OFFICIAL
`;

const telegram = `${color} TELEGRAM : ${reset}https://t.me/DesaOfficiall`;
const whatsapp = `${color} WHATSAPP : ${reset}https://wa.me/00000000000`;
const channel = `${color} CHANNEL  : ${reset}https://t.me/AboutDesaOfficial`;
const market = `${color} MARKET   : ${reset}https://t.me/AboutNanzz`;

const footer = `
          © DESA OFFICIAL
`;

let shown = false;

function showDesaBanner() {
    if (shown) return;
    shown = true;

    console.log(
        color + logo + reset +
        pink + title + reset +
        pink + modified + reset +
        '\n' +
        telegram + '\n' +
        whatsapp + '\n' +
        channel + '\n' +
        market + '\n' +
        gray + footer + reset
    );
}

// ===== EXPORT =====

showDesaBanner();

export { makeWASocket };
export default makeWASocket;

//# sourceMappingURL=index.js.map
