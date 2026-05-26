const fs = require('fs');

let html = fs.readFileSync('raw.html', 'utf8');
let cssMatch = html.match(/<style>([\s\S]*?)<\/style>/);
let css = cssMatch ? cssMatch[1] : '';

css = css.replace(/body \{/g, '.ascii-page-wrapper {');
css = css.replace(/body::before \{/g, '.ascii-page-wrapper::before {');

const tags = ['h1', 'h2', 'h3', 'h4', 'p', 'strong', 'a', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code'];
tags.forEach(tag => {
    const regex = new RegExp(`(?<![-a-zA-Z0-9_])${tag}(?![a-zA-Z0-9_-])`, 'g');
    css = css.replace(regex, `.ascii-page-wrapper ${tag}`);
});
css = css.replace(/\.ascii-page-wrapper ([a-zA-Z0-9_-]+)\s*,\s*([a-zA-Z0-9_-]+)/g, '.ascii-page-wrapper $1, .ascii-page-wrapper $2');
css = css.replace(/\.ascii-page-wrapper ([a-zA-Z0-9_-]+)\s*,\s*([a-zA-Z0-9_-]+)/g, '.ascii-page-wrapper $1, .ascii-page-wrapper $2');

let bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
let body = bodyMatch ? bodyMatch[1] : '';

body = body.replace(/class=/g, 'className=');
body = body.replace(/<br>/g, '<br />');
body = body.replace(/<hr>/g, '<hr />');
body = body.replace(/<img(.*?)(?<!\/)>/g, '<img$1 />');
body = body.replace(/<input(.*?)(?<!\/)>/g, '<input$1 />');
body = body.replace(/<script[\s\S]*?<\/script>/g, '');
body = body.replace(/onclick="[^"]*"/ig, '');

// style="margin-top:1.5rem;"
body = body.replace(/style="margin-top:1\.5rem;"/g, 'style={{ marginTop: "1.5rem" }}');
body = body.replace(/style="margin-top:1\.3rem;"/g, 'style={{ marginTop: "1.3rem" }}');
body = body.replace(/style="margin-top:1\.2rem;"/g, 'style={{ marginTop: "1.2rem" }}');
body = body.replace(/style="margin:1\.5rem 0;"/g, 'style={{ margin: "1.5rem 0" }}');
body = body.replace(/style="margin-bottom:1rem;"/g, 'style={{ marginBottom: "1rem" }}');
body = body.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

fs.writeFileSync('parsed.json', JSON.stringify({ css, body }, null, 2));
console.log('done');
