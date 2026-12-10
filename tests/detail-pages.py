from pathlib import Path
pages=['academic-info.html','academic-projects.html','academic-tools.html','gezi-rotalar.html','gezi-erasmus.html','topluluklar.html','blog.html','blog-akademik.html','blog-sosyal.html','akademik.html','sosyal.html','gezi.html']
for folder in [Path('.'),Path('en')]:
 for name in pages:
  text=(folder/name).read_text()
  assert 'detail-theme.css' in text, f'{folder/name}: missing shared design'
  assert 'detail-header' in text, f'{folder/name}: missing navigation'
  assert 'detail-theme.js' in text, f'{folder/name}: missing theme controls'
print('All detail pages use the shared design and navigation.')
