/** Remplace le script cdn.tailwindcss.com (Play CDN, réservé au développement).
 *  gray-500 est éclairci pour atteindre un contraste de 4,5:1 sur le fond sombre. */
module.exports = { content: ["./index.html"], theme: { extend: { colors: { gray: { 500: "#8b93a1" } } } }, plugins: [] };
