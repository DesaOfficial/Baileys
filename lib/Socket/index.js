
import { DEFAULT_CONNECTION_CONFIG } from '../Defaults/index.js';
import { makeCommunitiesSocket } from './communities.js';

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

const telegram = `${color} TELEGRAM : ${reset}https://t.me/DesaOfficial`;
const whatsapp = `${color} WHATSAPP : ${reset}https://wa.me/6285810227258`;
const channel = `${color} CHANNEL  : ${reset}https://t.me/DESAUTAMA`;
const market = `${color} MARKET   : ${reset}https://t.me/DESAMARKET1`;

const footer = `
          © DESA OFFICIAL
`;

let shown = false;

export function showDesaBanner() {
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

// ===== SOCKET INITIALIZATION =====

const makeWASocket = (config) => {
    showDesaBanner();

    const newConfig = {
        ...DEFAULT_CONNECTION_CONFIG,
        ...config
    };

    return makeCommunitiesSocket(newConfig);
};

export default makeWASocket;
