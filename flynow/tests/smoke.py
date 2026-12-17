"""Run with Playwright Python and a Vite preview on 4174."""
import json
import os
from pathlib import Path
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

data = Path("src/data")
cities = json.loads((data / "cities.json").read_text())
places = [place for file in (data / "places").glob("*.json")
          for place in json.loads(file.read_text())]
base = "http://127.0.0.1:4174"
errors = []

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page()
    page.set_default_timeout(4000)
    page.on("pageerror", lambda error: errors.append(str(error)))

    def go(path):
        page.goto(base + path)
        page.locator("h1").wait_for()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), path

    def click(label):
        page.get_by_text(label, exact=True).first.click()

    for width in [360, 390, 430, 768, 1366]:
        page.set_viewport_size({"width": width, "height": 850})
        for path in ["/", "/cidades", "/explorar", "/mapa", "/agenda", "/roteiro",
                     "/favoritos", "/colaborar", "/cidades/saquarema/teatro-municipal-mario-lago"]:
            go(path)
        for c in cities:
            go("/cidades/" + c["id"])
            page.reload()
            expect(page.locator("h1")).to_have_text(c["name"])
            expect(page.locator(".feature")).to_be_visible()
            expect(page.locator(".card")).to_have_count(0)
            expect(page.locator(".journal a")).to_have_count(2)
            expect(page.locator("main a[href^='http']:visible")).to_have_count(0)
            assert page.locator(".feature img").evaluate_all(
                "(imgs) => imgs.every(img => img.naturalWidth > 0)")
            for a in page.locator(".journal a").all():
                assert a.get_attribute("href") in ["/cidades/" + p["id"] for p in places]
            for label, codes in [("Turismo","pcne"),("Restaurantes","g"),("Hospedagem","h")]:
                page.locator(".topics").get_by_text(label,exact=True).click()
                expect(page.locator(".topics [aria-current]")).to_have_text(label)
                allowed = ["/cidades/" + p["id"] for p in places
                           if p["id"].startswith(c["id"] + "/") and p["category"] in codes]
                links = page.locator(".card h3 a").evaluate_all(
                    "(links) => links.map(a => a.getAttribute('href'))")
                assert links and len(links)==min(12, len(allowed)) and set(links)<=set(allowed)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                expect(page.locator("main a[href^='http']:visible")).to_have_count(0)
        print("OK", width, flush=True)

    page.set_viewport_size({"width": 360, "height": 800})
    go("/")
    page.locator(".cities a").first.click()
    expect(page.locator(".feature h1")).to_have_text("Saquarema")
    expect(page.locator(".dock")).to_be_in_viewport()
    page.locator(".postcards a").first.click()
    expect(page.locator(".card.p").first).to_be_visible()
    assert not page.locator(".card:not(.p)").count()
    page.go_back()
    expect(page.locator(".feature")).to_be_visible()
    page.emulate_media(reduced_motion="reduce")
    go("/cidades/saquarema")
    expect(page.get_by_label("Reproduzir")).to_be_visible()
    original = page.locator(".caption").inner_text()
    page.get_by_label("Próximo destaque").click()
    assert page.locator(".caption").inner_text() != original
    page.get_by_label("Destaque anterior").click()
    assert page.locator(".caption").inner_text() == original
    click("Turismo")
    click("Buscar e filtrar")
    page.get_by_role("searchbox").fill("Mario Lago")
    click("Ver detalhes")
    click("← Voltar")
    expect(page.locator(".card")).to_have_count(1)
    expect(page.get_by_role("searchbox")).to_have_value("Mario Lago")
    click("Limpar filtros")
    expect(page.locator(".topics a[aria-current]")).to_have_text("Turismo")
    click("Restaurantes")
    click("Vida noturna →")
    expect(page.locator(".card.b")).to_have_count(2)
    page.emulate_media(reduced_motion="no-preference")
    for p in places:
        go("/cidades/" + p["id"])
        expect(page.locator("h1")).to_have_text(p["name"])
        assert p["name"] in unquote(page.locator("a.btn").get_attribute("href"))
        expect(page.locator(".detail a[href^='http']:visible")).to_have_count(0)
        expect(page.locator(".detail .scene img")).to_be_visible()
        assert page.locator(".detail p a").count() >= len(p["sources"])
    print("Fichas", len(places), flush=True)

    go("/nao-existe")
    assert "404" in page.title()
    page.evaluate("""localStorage.setItem('flynow-v1',JSON.stringify({
        favorites:['0','paris'],trips:[{name:'Viagem antiga',date:'',note:'teste'}]}))""")
    go("/favoritos")
    expect(page.locator(".cities strong")).to_contain_text("Saquarema")
    go("/roteiro")
    expect(page.locator("textarea")).to_have_value("teste")
    go("/")
    expect(page.locator(".logo")).to_have_text("Flynow")
    expect(page.locator(".cities article")).to_have_count(len(cities))
    assert page.evaluate("getComputedStyle(document.querySelector('.hero')).backgroundImage.includes('flight.svg')")
    click("Minhas viagens")
    expect(page.locator("h1")).to_have_text("Meu roteiro")
    page.locator(".logo").click()
    page.get_by_label("Buscar no guia").fill("teatro")
    page.keyboard.press("Enter")
    search = page.get_by_role("searchbox")
    for q in ["teatro","Mario Lago","Mário Lago"]:
        search.fill(q)
        expect(page.locator(".cards")).to_contain_text("Teatro Municipal Mário Lago")
    search.fill("zzzzzz")
    expect(page.locator(".card")).to_have_count(0)
    click("Limpar filtros")
    page.get_by_role("combobox",name="Cidade",exact=True).select_option("saquarema")
    for key in ["g","h","c"]:
        page.get_by_label("Interesse").select_option(key)
        assert page.locator(".card").count()
    search.fill("Mario Lago")
    click("Ver detalhes")
    click("← Voltar")
    expect(search).to_have_value("Mario Lago")
    click("Ver detalhes")
    page.get_by_label("Favoritar Teatro Municipal Mário Lago").click()
    page.reload()
    expect(page.get_by_label("Favoritar Teatro Municipal Mário Lago")).to_have_attribute("aria-pressed","true")
    click("Sugerir correção")
    page.locator("[name=fonte]").fill("https://www.saquarema.rj.gov.br/")
    page.reload()
    click("Gerar proposta")
    with page.expect_download() as download:
        click("Baixar JSON")
    assert json.loads(download.value.path().read_text())["tipo"] == "correcao"
    go("/cidades/saquarema/teatro-municipal-mario-lago")
    click("Adicionar ao roteiro")
    page.locator("[name=name]").fill("Almoço")
    click("Adicionar parada")
    page.get_by_label("Subir",exact=True).last.click()
    page.locator("textarea").nth(1).fill("Reservar")
    page.reload()
    expect(page.locator("textarea").nth(1)).to_have_value("Reservar")
    with page.expect_download() as download:
        click("Baixar roteiro JSON")
    assert len(json.loads(download.value.path().read_text()))==3
    page.get_by_label("Remover",exact=True).first.click()
    expect(page.locator("textarea")).to_have_count(2)

    page.route("https://tile.openstreetmap.org/**",lambda r:r.abort())
    go("/mapa")
    click("Carregar mapa do OpenStreetMap")
    expect(page.locator(".pin")).to_have_count(sum("coords" in p for p in places))
    expect(page.get_by_role("status")).to_contain_text("mapa")
    page.locator(".pin").first.focus()
    page.keyboard.press("Enter")
    page.locator(".leaflet-popup a[href^='/cidades/']").click()
    expect(page.locator(".detail")).to_be_visible()
    page.clock.set_fixed_time("2027-01-02T12:00:00Z")
    go("/cidades/saquarema")
    page.get_by_label("Próximo destaque").click()
    assert "Natal de Luz" not in page.locator(".caption").inner_text()
    go("/agenda")
    assert "Natal de Luz" not in page.locator("main").inner_text()
    page.evaluate("localStorage.setItem('flynow-v2','{')")
    go("/favoritos")
    expect(page.get_by_role("alert")).to_be_visible()
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    page.route("**/*.webp", lambda r:r.abort())
    go("/")
    expect(page.locator(".cities article").first.locator(".drawing")).to_be_visible()
    page.context.set_offline(True)
    click("Colaborar")
    for name,value in dict(nome="Teste",referencia="Centro",descricao="Teste",fonte="https://example.org/").items():
        page.locator("[name="+name+"]").fill(value)
    page.locator("[name=cidade]").select_option("saquarema")
    page.locator("[name=categoria]").select_option("c")
    click("Gerar proposta")
    assert json.loads(page.locator("textarea[readonly]").input_value())["tipo"]=="sugestao"
    assert not errors, errors
    browser.close()
    print("Fluxos OK")
