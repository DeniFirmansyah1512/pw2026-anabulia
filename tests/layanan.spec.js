
import { test, expect } from "@playwright/test";

// Mengambil tautan menuju detail layanan
function tautanLayanan(page) {
  return page.locator('a[href^="/layanan/"]');
}

// Mengambil kolom pencarian layanan
function kolomPencarian(page) {
  return page
    .locator(
      'input[name="cari"], input[type="search"], input[placeholder*="cari" i]'
    )
    .first();
}

// ======================================================
// TEST 1: MEMBUKA KATALOG LAYANAN
// ======================================================
test("Katalog layanan berhasil ditampilkan", async ({ page }) => {
  const response = await page.goto("/layanan");

  expect(response?.status()).toBe(200);

  await expect(
    tautanLayanan(page).first()
  ).toBeVisible();

  await expect(
    page.getByText("Grooming Lengkap", { exact: true })
  ).toBeVisible();
});

// ======================================================
// TEST 2: MEMBUKA DETAIL LAYANAN
// ======================================================
test("Detail layanan menampilkan harga dan durasi", async ({ page }) => {
  await page.goto("/layanan");

  const layanan = tautanLayanan(page)
    .filter({ hasText: "Grooming Lengkap" })
    .first();

  await expect(layanan).toBeVisible();

  await layanan.click();

  await expect(page).toHaveURL(
    /\/layanan\/[^/?#]+\/?(?:[?#].*)?$/
  );

  await expect(
    page.getByRole("heading", {
      name: "Grooming Lengkap",
    })
  ).toBeVisible();

  await expect(
    page.getByText("Harga", { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText("Durasi", { exact: true })
  ).toBeVisible();
});

// ======================================================
// TEST 3: LIVE SEARCH LAYANAN
// ======================================================
test("Pencarian menampilkan layanan sesuai kata kunci", async ({ page }) => {
  await page.goto("/layanan");

  const grooming = tautanLayanan(page)
    .filter({ hasText: "Grooming Lengkap" });

  const potongKuku = tautanLayanan(page)
    .filter({ hasText: "Potong Kuku" });

  await expect(grooming.first()).toBeVisible();
  await expect(potongKuku.first()).toBeVisible();

  const pencarian = kolomPencarian(page);

  await expect(pencarian).toBeVisible();

  await pencarian.fill("Grooming Lengkap");

  await expect(grooming.first()).toBeVisible();
  await expect(potongKuku.first()).toBeHidden();
});

// ======================================================
// TEST 4: PENCARIAN TIDAK DITEMUKAN
// ======================================================
test("Pencarian tidak valid menghasilkan daftar kosong", async ({ page }) => {
  await page.goto("/layanan");

  await expect(
    tautanLayanan(page).first()
  ).toBeVisible();

  const pencarian = kolomPencarian(page);

  await expect(pencarian).toBeVisible();

  await pencarian.fill("zzzujiotomatiszzzz");

  await expect(
    tautanLayanan(page)
  ).toHaveCount(0);
});

// ======================================================
// TEST 5: REST API GET LAYANAN
// ======================================================
test("REST API GET layanan mengembalikan HTTP 200 dan JSON", async ({
  request,
}) => {
  const response = await request.get("/api/layanan");

  expect(response.status()).toBe(200);

  expect(
    response.headers()["content-type"]
  ).toContain("application/json");

  const data = await response.json();

  expect(data).not.toBeNull();
  expect(typeof data).toBe("object");
});

// ======================================================
// TEST 6: SLUG LAYANAN TIDAK DITEMUKAN
// ======================================================
test("Slug layanan tidak valid mengembalikan HTTP 404", async ({ page }) => {
  const response = await page.goto(
    "/layanan/layanan-uji-otomatis-tidak-ada-xyz"
  );

  expect(response?.status()).toBe(404);
});
