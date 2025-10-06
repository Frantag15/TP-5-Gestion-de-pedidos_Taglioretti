from playwright.sync_api import sync_playwright, expect

def run_verification(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Navigate to the app
    try:
        page.goto("http://localhost:5173")
    except Exception as e:
        print("Could not connect to the development server. Is it running on http://localhost:5173?")
        print(f"Error: {e}")
        browser.close()
        return

    # Take initial screenshot
    page.screenshot(path="jules-scratch/verification/initial_state.png")

    # Fill out the form to add a new order
    page.get_by_label("Cliente:").fill("Cliente de Prueba")
    page.get_by_placeholder("Nombre del producto").fill("Producto de Prueba")
    page.get_by_placeholder("Cantidad").fill("5")
    page.get_by_placeholder("Precio").fill("10")

    # Click the "Crear Pedido" button
    page.get_by_role("button", name="Crear Pedido").click()

    # Wait for the new order to appear in the list
    new_order = page.locator(".order-item", has_text="Cliente de Prueba")
    expect(new_order).to_be_visible()

    # Take final screenshot
    page.screenshot(path="jules-scratch/verification/final_state.png")

    browser.close()

with sync_playwright() as p:
    run_verification(p)