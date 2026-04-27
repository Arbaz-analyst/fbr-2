import pathlib
import PyPDF2

path = pathlib.Path(r'e:\n\Digital Invoicing API Documentation.pdf')
reader = PyPDF2.PdfReader(str(path))
print('exists', path.exists())
print('pages', len(reader.pages))
for i in range(12):
    print(f'--- PAGE {i+1} ---')
    print(reader.pages[i].extract_text() or '')
    print()
