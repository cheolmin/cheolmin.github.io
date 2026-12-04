import fs from 'node:fs';
const u = 'https://cheolmin.github.io/notion-blog/';
const h = '<!doctype html><meta charset="utf-8"><title>Redirecting</title><meta http-equiv="refresh" content="0; url=' + u + '"><link rel="canonical" href="' + u + '"><script>location.replace("' + u + '"+location.hash)</' + 'script><a href="' + u + '">' + u + '</a>';
fs.mkdirSync('_site', { recursive: true });
fs.writeFileSync('_site/index.html', h);
fs.writeFileSync('_site/404.html', h);
console.log('redirect written');
