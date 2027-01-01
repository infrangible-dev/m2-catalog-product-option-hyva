/**
 * Lets other modules change the prices of the custom options before the price block of Hyvä gets them.
 *
 * The event "infrangible:option-prices" of the document contains a copy of the prices by option ID, or by option ID and
 * value ID ("5_12"), which can be changed. The event "infrangible:option-prices-refresh" calculates them again.
 *
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
(function () {
    'use strict';

    const PRICE_EVENTS = ['update-custom-option-prices', 'update-custom-option-base-prices'],
        original = {},
        sent = new WeakSet();

    /**
     * Sends the changed prices to the price block.
     *
     * @param {String} name
     */
    function send(name) {
        const prices = Object.assign({}, original[name]),
            event = new CustomEvent(name, {detail: prices});

        document.dispatchEvent(new CustomEvent('infrangible:option-prices', {
            detail: {prices: prices, isBase: name === PRICE_EVENTS[1]}
        }));
        sent.add(event);
        window.dispatchEvent(event);
    }

    PRICE_EVENTS.forEach(function (name) {
        // the script is loaded before Alpine, so this is the first listener and the price block only gets the result
        window.addEventListener(name, function (event) {
            if (!sent.has(event)) {
                event.stopImmediatePropagation();
                original[name] = event.detail;
                send(name);
            }
        });
    });

    document.addEventListener('infrangible:option-prices-refresh', function () {
        Object.keys(original).forEach(send);
    });
}());
