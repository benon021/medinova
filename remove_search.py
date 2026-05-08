import os
import glob

search_link = '<a href="search.html" class="dropdown-item">Search</a>'

for f in glob.glob('*.html'):
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    if search_link in content:
        content = content.replace(search_link, '')
        
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)

print('Done removing search link.')
