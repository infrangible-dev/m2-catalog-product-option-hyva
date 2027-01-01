# Infrangible Catalog Product Option Hyvä

Shared base of the Infrangible modules for custom options in stores with a Hyvä theme, the counterpart of the price script of
[Catalog Product Option](https://www.infrangible.dev/modules/catalog-product-option) in Luma. It changes nothing on its own.

## Features

- Other modules can change the prices of the custom options before the price block of Hyvä gets them, for example to
  multiply them with a quantity.
- The prices that Hyvä shows at the options themselves stay unchanged.
- No template and no script of Hyvä is replaced; works with the CSP version of the theme, too.

## How it works

Hyvä sends the prices of the options to the price block with the events `update-custom-option-prices` and
`update-custom-option-base-prices`. The module takes these events, and dispatches `infrangible:option-prices` at the
document. Its `detail` contains:

| Property | Content |
|---|---|
| `prices` | copy of the prices by option ID (`5`), or by option ID and value ID (`5_12`), which listeners can change |
| `isBase` | whether these are the prices without tax |

The price block then gets the changed prices. Dispatch `infrangible:option-prices-refresh` at the document to calculate
them again, for example after a changed quantity:

```js
document.addEventListener('infrangible:option-prices', (event) => {
    event.detail.prices['5_12'] *= 2;
});
document.dispatchEvent(new CustomEvent('infrangible:option-prices-refresh'));
```

## Configuration

There are no settings.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-catalog-product-option` 2.0

## Installation

```bash
composer require infrangible/m2-catalog-product-option-hyva
bin/magento module:enable Infrangible_CatalogProductOptionHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

## License

Infrangible Catalog Product Option Hyvä is licensed under the MIT License - see the LICENSE file for details.
