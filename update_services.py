import glob

html_files = glob.glob('*.html')

for f in html_files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    if '<!-- Services Start -->' in content:
        parts = content.split('<!-- Services Start -->')
        if len(parts) > 1:
            end_parts = parts[1].split('<!-- Services End -->')
            if len(end_parts) > 1:
                services_html = end_parts[0]
                
                # Replace col-md-6 with col-md-6 col-6
                services_html = services_html.replace('col-lg-4 col-md-6"', 'col-lg-4 col-md-6 col-6"')
                
                # Reassemble
                new_content = parts[0] + '<!-- Services Start -->' + services_html + '<!-- Services End -->' + end_parts[1]
                
                with open(f, 'w', encoding='utf-8') as file:
                    file.write(new_content)
                print(f'Updated services in {f}')
