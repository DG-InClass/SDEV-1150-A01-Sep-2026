# In-Class Lesson 23

The focus of this will be using the **lifecycle callbacks** that the browser calls on our custom elements as well as creating/using private member variables with getters/setters for managing the internal "state" of our custom element.

- `connectedCallback()` is helpful for attaching listeners and performing initial render work. It is called by the browser when the custom element instance is added to the DOM.
- `disconnectedCallback()` is helpful for removing listeners or cleaning up resources. It is called by the browser when the custom element instances is removed from the DOM.
- `attributeChangedCallback()` is an opportunity to sychronize observed attribute changes with our custom element's internal state. It is called by the browser whenever an attribute value changes on our custom element instance, as long as the attribute is part of the `observedAttributes` array.

