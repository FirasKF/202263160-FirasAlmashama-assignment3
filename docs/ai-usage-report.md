# AI Usage Report — Assignment 3

---

## Tools Used & Use Cases

### Ask AI (Codeway)
- **Code Generation:** Used to generate JavaScript code for new A3 features including GitHub API integration, project sorting, site visit timer, visitor name storage, and collapsible sections.
- **Code Review:** AI reviewed existing A2 code and suggested improvements for performance (debounce) and form validation (multi-step checks).
- **Documentation Support:** AI helped structure and write the README, technical documentation, and this AI usage report.
- **Debugging:** Used AI to troubleshoot issues with DOM element IDs conflicting (e.g., `name` input vs visitor name input).

---

## Benefits & Challenges

### Benefits
- **Faster development:** AI generated boilerplate code quickly, letting me focus on understanding and customizing it.
- **Better structure:** AI suggested organizing code with clear section comments and reusable functions like `debounce()` and `validateField()`.
- **Error prevention:** AI caught potential issues (like ID conflicts) before they became bugs.
- **Learning:** AI explanations helped me understand concepts like `IntersectionObserver`, `async/await`, and `localStorage` state management patterns.

### Challenges
- **Context limitations:** AI couldn't access my GitHub repo or CSS file directly, so I had to provide code manually.
- **Generic suggestions:** Some AI-generated CSS used CSS custom properties (`var(--color-surface)`) that may not match my exact variable names — I needed to adapt them.
- **Over-engineering risk:** AI sometimes suggested more complex solutions than necessary. I simplified where appropriate.

---

## Learning Outcomes

Through using AI in this assignment, I learned:
- How to fetch data from the **GitHub REST API** and handle pagination/errors
- How **debouncing** improves performance on search inputs
- How to implement **multi-step form validation** with reusable validation functions
- How to use **`localStorage`** for multiple state management features (theme, visitor name)
- How to use the **`hidden` attribute** and `aria-expanded` for accessible show/hide toggles
- How to structure **clean, well-commented JavaScript** with logical sections

---

## Responsible Use & Modifications

All AI-generated code was:

1. **Reviewed line by line** — I read and understood every function before including it
2. **Modified to fit my project** — Variable names, class names, and DOM references were adapted to match my existing HTML/CSS structure
3. **Tested manually** — Every feature was tested in the browser to confirm it works correctly
4. **Commented** — I added or improved comments to explain what each section does

AI was used as a **learning assistant and productivity tool**, not as a replacement for my own understanding. I can explain how every feature in the project works.
