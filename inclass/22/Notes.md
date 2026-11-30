# Styling Custom Elements

> **Prior Knowledge:** You should be familiar with CSS pseudo classes and CSS pseudo elements as well as CSS variables.>

Custom elements build on the Shadow DOM have the benefit of their internal styling being isolated from the styles that are applied to the page. Styles inside a shadow root affect the component’s internal markup. Page styles do not freely reach into the shadow root, but the containing page can still style the host element and any intentional hooks the component exposes. However, inherited CSS properties, such as `color` and `font-family`, can pass through the Shadow DOM boundary without an explicitly exposed customization mechanism.

The following CSS features allow controlled styling and customization across the Shadow DOM boundary:

| Feature               | Technical terminology                 |
| --------------------- | ------------------------------------- |
| `:host`               | CSS pseudo-class                      |
| `:host()`             | Functional CSS pseudo-class           |
| `::slotted()`         | CSS pseudo-element                    |
| CSS custom properties | CSS custom properties (CSS variables) |
| `part`                | HTML global attribute                 |
| `::part()`            | CSS pseudo-element                    |

MDN categorizes these features primarily under [**CSS scoping**](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scoping) and [**CSS shadow parts**](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Shadow_parts).

- `:host` styles the custom element from inside its own shadow root.
- `:host()` targets the host only when it matches a selector, such as an attribute.
- `::slotted()` styles light-DOM content assigned to a slot.
- CSS custom properties let the page provide theme values to the component.
- `part` and `::part` expose specific internal elements for external styling.


## **An important technical distinction**

Not everything in that list is necessarily a customization point exposed by the component.

- `:host`, `:host()` and `::slotted()` are mechanisms used within the component's shadow stylesheet.
- CSS custom properties and `part`/`::part()` can provide an intentional public styling interface for consumers of the component.

----

## The `part` Attribute

| Before | After |
|---|---|
| ![alt text](before-part-attribute.png) | ![alt text](after-part-attribute.png) |
