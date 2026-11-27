# LunaCandle — GitHub Pages website

A minimal, responsive, trilingual (Persian / English / Turkish) static product gallery.

## Preview locally
Open `index.html` in a browser. For best results, use a small local web server.

## Add candle photos and prices
1. Add your image files to the `images/` folder.
2. Open `products.js`.
3. For each product, set `image` to a path such as `images/candle-01.jpg`.
4. Replace the three names and `price` values.
5. Copy a product object to add more products. Keep the three language names (`fa`, `en`, `tr`).

Example:
```js
{
  image: "images/candle-01.jpg",
  name: { fa: "شمع وانیلی", en: "Vanilla Candle", tr: "Vanilyalı Mum" },
  price: "450,000",
  currency: { fa: "تومان", en: "Toman", tr: "Toman" }
}
```

## Publish on GitHub Pages
1. Create a GitHub repository (for example `lunacandle`).
2. Upload all files and the `images` folder to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. GitHub will show the public website URL in the Pages section.

## Important
GitHub Pages is static hosting. Product changes are made by editing `products.js` and uploading photos to GitHub, then committing the changes. A persistent upload/admin panel and online payments need a separate backend/service.
