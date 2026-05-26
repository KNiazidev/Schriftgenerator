import re

def process_html_to_jsx(html_file, output_file):
    with open(html_file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract CSS
    css_match = re.search(r'<style>(.*?)</style>', content, re.DOTALL)
    css = css_match.group(1) if css_match else ''

    # Scope CSS
    # Add .ascii-page-wrapper before generic tags
    css = css.replace('body {', '.ascii-page-wrapper {')
    css = css.replace('body::before {', '.ascii-page-wrapper::before {')
    
    tags = ['h1', 'h2', 'h3', 'h4', 'p', 'strong', 'a', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code']
    for tag in tags:
        # Avoid replacing inside class names or other contexts.
        # This is a bit naive but should work for this simple CSS.
        css = re.sub(rf'(?<![-a-zA-Z0-9_]){tag}(?![a-zA-Z0-9_-])', f'.ascii-page-wrapper {tag}', css)
    
    # Fix commas in selectors like 'h1, h2, h3' which might become '.ascii-page-wrapper h1, .ascii-page-wrapper h2'
    css = re.sub(r'\.ascii-page-wrapper\s+([a-zA-Z0-9_-]+)\s*,\s*([a-zA-Z0-9_-]+)', r'.ascii-page-wrapper \1, .ascii-page-wrapper \2', css)
    css = re.sub(r'\.ascii-page-wrapper\s+([a-zA-Z0-9_-]+)\s*,\s*([a-zA-Z0-9_-]+)', r'.ascii-page-wrapper \1, .ascii-page-wrapper \2', css)
    css = re.sub(r'\.ascii-page-wrapper\s+([a-zA-Z0-9_-]+)\s*,\s*([a-zA-Z0-9_-]+)', r'.ascii-page-wrapper \1, .ascii-page-wrapper \2', css)

    # Clean up pseudo elements in replaced tags if any
    
    # Extract Body content
    body_match = re.search(r'<body>(.*?)</body>', content, re.DOTALL)
    if not body_match:
        print("No body found")
        return
    body_html = body_match.group(1)

    # Convert class to className
    body_html = body_html.replace('class=', 'className=')
    
    # Fix self-closing tags
    body_html = re.sub(r'<br>', '<br />', body_html)
    body_html = re.sub(r'<hr>', '<hr />', body_html)
    body_html = re.sub(r'<img(.*?)(?<!/)>', r'<img\1 />', body_html)
    body_html = re.sub(r'<input(.*?)(?<!/)>', r'<input\1 />', body_html)
    
    # Remove script tags
    body_html = re.sub(r'<script.*?>.*?</script>', '', body_html, flags=re.DOTALL)
    
    # style string to object conversion
    # find style="..."
    def style_replacer(match):
        style_str = match.group(1)
        styles = []
        for prop in style_str.split(';'):
            prop = prop.strip()
            if not prop: continue
            if ':' not in prop: continue
            k, v = prop.split(':', 1)
            k = k.strip()
            v = v.strip()
            # camelCase key
            k = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k)
            styles.append(f"{k}: '{v}'")
        return 'style={{' + ', '.join(styles) + '}}'
        
    body_html = re.sub(r'style="([^"]*)"', style_replacer, body_html)
    
    # Fix HTML comments to JSX comments
    body_html = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', body_html)

    # Change onclick to onClick
    body_html = re.sub(r'onclick=', 'onClick=', body_html, flags=re.IGNORECASE)

    out = {
        "css": css,
        "jsx": body_html
    }

    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    process_html_to_jsx("C:/Users/Administrator/.gemini/antigravity/brain/d429d260-829a-4679-9e7a-98914f69a382/logs/overview.txt", "parsed.json")
