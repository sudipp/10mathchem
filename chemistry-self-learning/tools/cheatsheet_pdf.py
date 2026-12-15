"""Make the 1-page cheat sheet PDF from the offline guide.

Run after `npm run build:review` (or `npm run build`):  python tools/cheatsheet_pdf.py
Needs the Python `playwright` package and Microsoft Edge. Writes public/chemistry-final-cheat-sheet.pdf (served by the site)
and a copy in ../Chemistry/. It fails unless the PDF is exactly one Letter page, because only one page is allowed.
"""
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'public' / 'chemistry-mastery-guide.html'
TARGETS = [ROOT / 'public' / 'chemistry-final-cheat-sheet.pdf', ROOT.parent / 'Chemistry' / 'chemistry-final-cheat-sheet.pdf']
PAGE_PX = 11 * 96  # a Letter page is 11 in tall; CSS pixels are 96 per inch


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='msedge')
        page = browser.new_page(viewport={'width': 816, 'height': 1056})
        page.add_init_script('window.print = () => {}')  # the app asks to print; we print to PDF ourselves
        page.goto(SOURCE.as_uri())
        page.wait_for_selector('.chem-review')
        page.locator('.cr-menu summary').click()
        page.get_by_role('button', name='1-page cheat sheet (Letter)').click()
        page.wait_for_selector('.cr-print-onepage .cr-sheet', state='attached')
        page.emulate_media(media='print')
        page.wait_for_timeout(300)
        height = page.evaluate("() => document.querySelector('.cr-print-onepage .cr-sheet').getBoundingClientRect().height")
        pdf = page.pdf(format='Letter', print_background=True, prefer_css_page_size=True, margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'})
        browser.close()
    pages = len(re.findall(rb'/Type\s*/Page[^s]', pdf))
    print(f'sheet height {height:.0f}px of {PAGE_PX}px ({height / PAGE_PX:.0%} of the page), PDF pages: {pages}')
    if pages != 1 or height > PAGE_PX:
        sys.exit('The cheat sheet does not fit on one page: shorten onePage.js.')
    for target in TARGETS:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(pdf)
        print('wrote', target)


if __name__ == '__main__':
    main()
