# Lesson 24 - Test-Driven Development 🚀

![alt text](image.png)

Project setup:

1. In the `~/inclass/24/demo/` folder, run the following

    ```ps
    pnpm init
    pnpm add -D -E vitest @vitest/coverage-v8
    ```

2. Edit the `package.json`

```diff
  "scripts": {
-   "test": "echo \"Error: no test specified\" && exit 1"
+   "test": "vitest",
+   "test:once": "vitest run",
+   "test:coverage": "vitest run --coverage"
  },
```

3. Run the following in the terminal: **`pnpm test`**



![alt text](image-1.png)

![alt text](image-2.png)