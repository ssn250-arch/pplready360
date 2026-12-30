// Netlify build sets URL automatically; also supports node configure-share.cjs https://your-site.netlify.app
const fs=require('node:fs'); const raw=process.argv[2]||process.env.URL;
if(!raw){console.log('No site URL supplied; keeping configured preview image.');process.exit(0)}
const url=new URL(raw);if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||url.pathname!=='/')throw Error('Use the HTTPS root site URL.');
const path=__dirname+'/index.html';let h=fs.readFileSync(path,'utf8');const img=url.origin+'/assets/pplready-110.jpg';
h=h.replace(/(<meta property="og:image" content=")[^"]*(")/,'$1'+img+'$2').replace(/(<meta name="twitter:image" content=")[^"]*(")/,'$1'+img+'$2').replace(/<meta property="og:url" content="[^"]*">/g,'').replace('</head>',`<meta property="og:url" content="${url.origin}/"></head>`);fs.writeFileSync(path,h);console.log('Share preview set to '+url.origin);
