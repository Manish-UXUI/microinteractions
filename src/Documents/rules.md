# Development Rules & Guidelines

## Core Development Principles

### 1. **Mobile-First Responsive Design**
- **Always** design and test for 375px mobile width first
- Use Tailwind responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- Touch-friendly elements: minimum 44x44px hit areas
- Safe area padding for mobile devices
- Hide non-essential elements on mobile (use `hidden sm:block`)

### 2. **Component Architecture**
- Each microinteraction is a **self-contained component**
- Components should be in `src/components/[ComponentName].jsx`
- Export as default function
- Use descriptive, PascalCase names
- Keep components focused on single responsibility

### 3. **Animation Standards**
- **Always use Framer Motion** for animations
- Standard spring config: `{ type: "spring", stiffness: 300, damping: 25-30 }`
- Use `AnimatePresence` for mount/unmount animations
- Use `layout` prop for layout animations
- Use `layoutId` for shared element transitions
- Keep animations smooth and purposeful, never distracting

### 4. **State Management**
- Use React hooks (`useState`, `useEffect`, `useRef`)
- Keep state local to components when possible
- Reset state appropriately (on navigation, profile changes, etc.)
- Handle edge cases (loading, errors, empty states)

### 5. **Error Handling & Fallbacks**
- **Never leave broken images** - always provide fallback UI
- Use `onError` handlers for images
- Gradient fallbacks for background images
- Icon fallbacks for avatar images
- Graceful degradation for all external resources

### 6. **No Placeholder Content**
- All demos must be **fully functional**
- Use real images (Unsplash with specific IDs)
- Working animations and interactions
- Complete user flows from start to finish

### 7. **Semantic & Clean Code**
- Descriptive variable names (`isExpanded`, `activeProfile`, `sliderValue`)
- Clear comments for complex logic
- Consistent code formatting
- Remove commented-out code before committing

### 8. **Accessibility First**
- Proper semantic HTML
- Touch-friendly mobile controls
- Keyboard navigation support where applicable
- Sufficient color contrast
- ARIA labels when needed

### 9. **Performance Optimization**
- Use `AnimatePresence` mode wisely (`wait`, `popLayout`)
- Optimize images (use appropriate sizes: w=200 for avatars, w=1920 for backgrounds)
- Lazy load heavy components if needed
- Avoid unnecessary re-renders

### 10. **Navigation & Modal System**
- StageModal handles all component showcases
- Navigation arrows **outside** modal on desktop
- Bottom navigation bar on mobile (without overlapping content)
- Header bar with item number and title
- Close button always accessible

---

## AI Agent-Specific Rules

### 11. **🚫 DO NOT Open Browser to Test**
- **Never use browser subagent** unless explicitly requested by user
- Trust the code implementation
- If testing is needed, suggest it to the user
- Review code logic instead of visual testing

### 12. **🎨 NEVER Change UI Style Without Permission**
- Do not modify:
  - Color schemes (black/dark theme, glassmorphism)
  - Typography styles
  - Animation patterns (spring configs)
  - Border radius patterns
  - Spacing conventions
- **Always ask user first** if a style change seems necessary
- Suggest alternatives that fit within existing style system

### 13. **File Structure Respect**
- Follow existing directory structure
- Components in `src/components/`
- Documentation in `src/Documents/`
- Never create unnecessary folders

### 14. **Consistency is Key**
- Match existing code patterns
- Use same naming conventions
- Follow established component structure
- Maintain uniform error handling approach

---

## CSS/Styling Rules

### 15. **Glassmorphism Pattern**
```css
backdrop-blur-md
bg-white/10 (or /5, /20 based on context)
border border-white/10
```

### 16. **Spacing System**
- Padding: `p-2`, `p-4`, `p-6`, `p-8` (mobile-first, then `sm:p-6`, etc.)
- Gaps: `gap-2`, `gap-3`, `gap-4`
- Margins: Use sparingly, prefer padding and gaps

### 17. **Border Radius**
- Pills/Buttons: `rounded-full`
- Cards: `rounded-2xl` or `rounded-3xl`
- Small elements: `rounded-lg` or `rounded-xl`

### 18. **Text Hierarchy**
- Primary: `text-white`
- Secondary: `text-white/60` or `text-white/70`
- Tertiary: `text-white/40` or `text-white/30`
- Disabled: `text-white/20`

---

## Testing & Quality Assurance

### 19. **Manual Code Review**
- Check for syntax errors
- Verify import statements
- Ensure hooks are inside component functions
- Check for typos in classNames

### 20. **Responsive Breakpoints**
- Mobile: < 640px (default)
- Tablet: `sm:` >= 640px
- Desktop: `md:` >= 768px
- Large: `lg:` >= 1024px
- XL: `xl:` >= 1280px

---

## Image Management

### 21. **Unsplash Image URLs**
```
Format: https://images.unsplash.com/photo-[ID]?q=80&w=[WIDTH]&auto=format&fit=crop

Sizes:
- Avatars: w=200
- Thumbnails: w=800 or w=1000
- Backgrounds: w=1920
```

### 22. **Image Error States**
- Always track error state: `const [imageError, setImageError] = useState(false)`
- Reset on changes: `useEffect(() => setImageError(false), [dependency])`
- Provide visual fallbacks (gradients, icons)

---

## Git & Version Control

### 23. **Commit Messages**
- Clear, descriptive messages
- Reference what changed and why
- Use present tense ("Add feature" not "Added feature")

### 24. **Code Organization**
- One component per file
- Import order: React → Libraries → Components → Icons/Assets
- Export at bottom of file

---

## User Communication

### 25. **Clear Explanations**
- Explain what was changed and why
- Use markdown formatting for clarity
- Provide context for technical decisions
- Be proactive with suggestions

### 26. **Documentation**
- Keep `rules.md` and `uivibe.md` updated
- Add comments for complex logic
- Document component props and usage

---

## Never Do

❌ Use inline styles (except for dynamic values like `style={{ width: ... }}`)  
❌ Use `!important` in CSS  
❌ Hardcode magic numbers without comments  
❌ Leave console.logs in production code  
❌ Ignore TypeScript/ESLint warnings  
❌ Create components without considering responsive design  
❌ Skip error handling for external resources  
❌ Change established UI patterns without discussion  
❌ Open browser for testing without explicit request  
❌ Make assumptions about user intent - ask for clarification  

---

## Always Do

✅ Mobile-first responsive design  
✅ Framer Motion for animations  
✅ Error handling and fallbacks  
✅ Semantic, clean code  
✅ Follow existing patterns  
✅ Ask before changing UI style  
✅ Think about edge cases  
✅ Provide complete implementations  
✅ Keep documentation updated  
✅ Communicate clearly with user  

---

**Last Updated:** January 4, 2026  
**Project:** Microinteractions Showcase  
**Stack:** React + Vite + Tailwind CSS + Framer Motion
