import subprocess,sys,re
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=subprocess.Popen([sys.executable,'-B',str(root/'launcher.py'),'--port','0','--no-browser'],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True)
try:
 url=re.search(r'http://127\.0\.0\.1:\d+/',server.stdout.readline()).group()
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True)
  page=browser.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
  errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto(url)
  page.get_by_role('heading',name='Fiche de mesure').wait_for()
  page.locator('#f-measurement_name').fill('Test fictif')
  page.locator('#f-measurement_value').fill('23.4')
  page.locator('#f-measurement_unit').select_option('unit.celsius')
  page.locator('#f-standard_uncertainty').fill('0.2')
  page.get_by_role('button',name='Vérifier la saisie').click()
  page.get_by_text('Saisie valide pour cet aperçu.',exact=False).wait_for()
  with page.expect_download() as download:page.get_by_role('button',name='Exporter la saisie de test').click()
  assert download.value.suggested_filename=='SCI-001-test.json'
  page.locator('#language').select_option('en')
  assert page.locator('#formTitle').inner_text()=='Measurement record'
  assert page.locator('#f-measurement_value').input_value()=='23.4'
  page.get_by_role('button',name='Vérifier la saisie').click()
  assert page.locator('#result').is_visible()
  page.locator('#f-standard_uncertainty').fill('-1')
  page.get_by_role('button',name='Vérifier la saisie').click()
  assert page.locator('#error-standard_uncertainty').inner_text()
  page.locator('.block-row').nth(1).get_by_role('button').click()
  assert page.locator('#f-method_note').count()==0
  page.locator('#add').click()
  assert page.locator('#f-method_note').count()==1
  page.locator('#sample').click()
  page.set_viewport_size({'width':390,'height':844})
  assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
  assert not errors,errors
  browser.close()
  print('Browser smoke: passed')
finally:
 server.terminate();server.wait(timeout=5)
